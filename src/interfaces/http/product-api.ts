import { Router } from 'express';
import type { Request, RequestHandler, Response } from 'express';

import type { ProductUseCases } from '../../application/ports/product-use-cases';
import type { ProductValidation } from '../../application/ports/product-validation';
import {
  DuplicateProductError,
  PersistenceUnavailableError,
  ProductError,
  ProductNotFoundError,
  ProductValidationError,
} from '../../domain/errors/product-errors';
import type {
  CreateProductRequest,
  Product,
  ProductList,
  UpdateProductRequest,
  ValidationFieldError,
} from '../../domain/models/product';

export type EmptyResponse = Record<string, never>;

export interface ProductApiErrorResponse {
  readonly error: string;
  readonly code: string;
  readonly message: string;
  readonly details: ValidationFieldError[];
  readonly errors: ValidationFieldError[];
  readonly retryable: boolean;
}

interface NormalizedApiError {
  readonly statusCode: number;
  readonly code: string;
  readonly message: string;
  readonly details: ValidationFieldError[];
  readonly retryable: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidationFieldError(value: unknown): value is ValidationFieldError {
  return (
    isRecord(value) &&
    typeof value.field === 'string' &&
    typeof value.message === 'string'
  );
}

function toHttpErrorStatus(value: unknown): number | undefined {
  if (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 400 &&
    value <= 599
  ) {
    return value;
  }
  return undefined;
}

/**
 * Adaptador HTTP del CRUD. Valida la frontera, delega en los casos de uso
 * y normaliza las respuestas y los errores.
 */
export class ProductApi {
  public readonly router: Router;
  private readonly useCases: ProductUseCases;
  private readonly validation: ProductValidation;

  constructor(useCases: ProductUseCases, validation: ProductValidation) {
    this.useCases = useCases;
    this.validation = validation;
    this.router = Router();
    this.registerRoutes();
  }

  public get routes(): Router {
    return this.router;
  }

  public getRouter(): Router {
    return this.router;
  }

  public createRouter(): Router {
    return this.router;
  }

  public async createProduct(
    request: Request,
    response: Response,
  ): Promise<void> {
    const input = this.validation.validateCreate(request.body);
    const product = await this.useCases.create(input);
    this.sendJson(response, 201, this.toProductResponse(product));
  }

  public async listProducts(
    _request: Request,
    response: Response,
  ): Promise<void> {
    const products = await this.useCases.list();
    this.sendJson(response, 200, this.toProductListResponse(products));
  }

  public async getProductById(
    request: Request,
    response: Response,
  ): Promise<void> {
    const productId = this.readProductId(request);
    const product = await this.useCases.getById(productId);
    this.sendJson(response, 200, this.toProductResponse(product));
  }

  public async updateProduct(
    request: Request,
    response: Response,
  ): Promise<void> {
    const productId = this.readProductId(request);
    const input = this.validation.validateUpdate(request.body);
    const product = await this.useCases.update(productId, input);
    this.sendJson(response, 200, this.toProductResponse(product));
  }

  public async deleteProduct(
    request: Request,
    response: Response,
  ): Promise<void> {
    const productId = this.readProductId(request);
    await this.useCases.remove(productId);
    this.sendNoContent(response);
  }

  public handleError(error: unknown, response: Response): void {
    const normalized = this.normalizeError(error);
    const details = [...normalized.details];
    const body: ProductApiErrorResponse = {
      error: normalized.code,
      code: normalized.code,
      message: normalized.message,
      details,
      errors: [...details],
      retryable: normalized.retryable,
    };

    this.sendJson(response, normalized.statusCode, body);
  }

  private registerRoutes(): void {
    this.router.post('/', this.wrapHandler(this.createProduct.bind(this)));
    this.router.get('/', this.wrapHandler(this.listProducts.bind(this)));
    this.router.get('/:id', this.wrapHandler(this.getProductById.bind(this)));
    this.router.put('/:id', this.wrapHandler(this.updateProduct.bind(this)));
    this.router.delete('/:id', this.wrapHandler(this.deleteProduct.bind(this)));
  }

  private wrapHandler(
    action: (request: Request, response: Response) => Promise<void>,
  ): RequestHandler {
    return (request, response) => {
      action(request, response).catch((error: unknown) => {
        this.handleError(error, response);
      });
    };
  }

  private readProductId(request: Request): string {
    const rawId: unknown = request.params.id;

    if (typeof rawId !== 'string' || rawId.trim() === '') {
      throw new ProductValidationError([
        {
          field: 'id',
          message: 'El identificador del producto es obligatorio',
        },
      ]);
    }

    return rawId.trim();
  }

  private toProductListResponse(result: Product[] | ProductList): ProductList {
    const items = Array.isArray(result) ? result : result.items;
    return {
      items: items.map((product) => this.toProductResponse(product)),
    };
  }

  private toProductResponse(product: Product): Product {
    const response: Product = {
      id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };

    if (product.description !== undefined) {
      response.description = product.description;
    }
    if (product.category !== undefined) {
      response.category = product.category;
    }

    return response;
  }

  private normalizeError(error: unknown): NormalizedApiError {
    const productError = this.asProductError(error);
    const statusCode = this.resolveStatusCode(error, productError);
    const code = this.resolveCode(error, productError, statusCode);
    const message = this.resolveMessage(error, productError, statusCode);
    const details = this.resolveDetails(error, productError);

    return {
      statusCode,
      code,
      message,
      details,
      retryable: productError?.retryable === true || statusCode === 503,
    };
  }

  private resolveStatusCode(
    error: unknown,
    productError: ProductError | undefined,
  ): number {
    if (error instanceof ProductValidationError) {
      return 400;
    }
    if (error instanceof ProductNotFoundError) {
      return 404;
    }
    if (error instanceof DuplicateProductError) {
      return 409;
    }
    if (error instanceof PersistenceUnavailableError) {
      return 503;
    }
    if (productError?.retryable === true) {
      return 503;
    }

    const domainStatus =
      toHttpErrorStatus(productError?.statusCode) ??
      toHttpErrorStatus(productError?.status);
    if (domainStatus !== undefined) {
      return domainStatus;
    }

    const rawStatus = this.readNumericStatus(error);
    if (rawStatus !== undefined) {
      return rawStatus;
    }

    const rawCode = this.readRawCode(error).toUpperCase();
    if (
      rawCode.includes('VALIDATION') ||
      rawCode.includes('INVALID') ||
      rawCode.includes('BAD_REQUEST')
    ) {
      return 400;
    }
    if (rawCode.includes('NOT_FOUND') || rawCode.includes('NOTFOUND')) {
      return 404;
    }
    if (
      rawCode.includes('DUPLICATE') ||
      rawCode.includes('ALREADY_EXISTS') ||
      rawCode.includes('CONDITIONALCHECKFAILED')
    ) {
      return 409;
    }
    if (
      rawCode.includes('THROTTL') ||
      rawCode.includes('PROVISIONED') ||
      rawCode.includes('REQUESTLIMIT') ||
      rawCode.includes('UNAVAILABLE') ||
      rawCode.includes('TIMEOUT')
    ) {
      return 503;
    }

    return 500;
  }

  private resolveCode(
    error: unknown,
    productError: ProductError | undefined,
    statusCode: number,
  ): string {
    if (
      productError !== undefined &&
      typeof productError.code === 'string' &&
      productError.code.trim() !== ''
    ) {
      return productError.code;
    }

    switch (statusCode) {
      case 400:
        return 'VALIDATION_ERROR';
      case 404:
        return 'PRODUCT_NOT_FOUND';
      case 409:
        return 'DUPLICATE_PRODUCT';
      case 503:
        return 'PERSISTENCE_UNAVAILABLE';
      default: {
        const rawCode = this.readRawCode(error).trim();
        return rawCode === '' ? 'INTERNAL_ERROR' : rawCode;
      }
    }
  }

  private resolveMessage(
    error: unknown,
    productError: ProductError | undefined,
    statusCode: number,
  ): string {
    if (
      productError !== undefined &&
      typeof productError.message === 'string' &&
      productError.message.trim() !== ''
    ) {
      return productError.message;
    }

    if (
      statusCode < 500 &&
      error instanceof Error &&
      typeof error.message === 'string' &&
      error.message.trim() !== ''
    ) {
      return error.message;
    }

    switch (statusCode) {
      case 400:
        return 'La solicitud contiene datos invalidos';
      case 404:
        return 'El producto solicitado no existe';
      case 409:
        return 'Ya existe un producto que entra en conflicto con la solicitud';
      case 503:
        return 'El almacenamiento no esta disponible temporalmente';
      default:
        return 'Ocurrio un error interno al procesar la solicitud';
    }
  }

  private resolveDetails(
    error: unknown,
    productError: ProductError | undefined,
  ): ValidationFieldError[] {
    if (
      productError !== undefined &&
      Array.isArray(productError.details) &&
      productError.details.length > 0
    ) {
      return productError.details.filter(isValidationFieldError);
    }

    if (!isRecord(error)) {
      return [];
    }

    const candidates: unknown[] = [error.details, error.errors];
    for (const candidate of candidates) {
      if (Array.isArray(candidate)) {
        return candidate.filter(isValidationFieldError);
      }
    }

    return [];
  }

  private asProductError(error: unknown): ProductError | undefined {
    return error instanceof ProductError ? error : undefined;
  }

  private readRawCode(error: unknown): string {
    if (
      error instanceof Error &&
      typeof error.name === 'string' &&
      error.name !== 'Error'
    ) {
      return error.name;
    }

    if (!isRecord(error)) {
      return '';
    }

    const candidate = error.code ?? error.name ?? error.__type;
    return typeof candidate === 'string' ? candidate : '';
  }

  private readNumericStatus(error: unknown): number | undefined {
    if (!isRecord(error)) {
      return undefined;
    }

    const directStatus =
      toHttpErrorStatus(error.statusCode) ?? toHttpErrorStatus(error.status);
    if (directStatus !== undefined) {
      return directStatus;
    }

    const metadata = error.$metadata;
    if (isRecord(metadata)) {
      return toHttpErrorStatus(metadata.httpStatusCode);
    }

    return undefined;
  }

  private sendJson(
    response: Response,
    statusCode: number,
    payload: unknown,
  ): void {
    response.statusCode = statusCode;
    response.json(payload);
  }

  private sendNoContent(response: Response): void {
    response.statusCode = 204;
    response.json({});
  }
}

export function createProductApi(
  useCases: ProductUseCases,
  validation: ProductValidation,
): ProductApi {
  return new ProductApi(useCases, validation);
}

export function createProductApiRouter(
  useCases: ProductUseCases,
  validation: ProductValidation,
): Router {
  return new ProductApi(useCases, validation).router;
}

export default ProductApi;