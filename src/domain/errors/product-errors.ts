import type { ValidationFieldError } from '../models/product';
import type { PersistenceOperationContext } from '../models/persistence-operation-context';

export type { ValidationFieldError } from '../models/product';

export type ProductErrorCode =
  | 'VALIDATION_ERROR'
  | 'PRODUCT_NOT_FOUND'
  | 'DUPLICATE_PRODUCT'
  | 'PERSISTENCE_UNAVAILABLE'
  | 'PERSISTENCE_FAILURE'
  | 'UNKNOWN_ERROR';

export interface ProductErrorOptions {
  readonly cause?: unknown;
  readonly details?: readonly ValidationFieldError[];
}

export class ProductError extends Error {
  readonly code: ProductErrorCode;
  readonly statusCode: number;
  readonly status: number;
  readonly retryable: boolean;
  readonly details: readonly ValidationFieldError[];

  constructor(
    message: string,
    code: ProductErrorCode,
    statusCode = 500,
    retryable = false,
    options: ProductErrorOptions = {},
  ) {
    super(
      message,
      options.cause === undefined ? undefined : { cause: options.cause },
    );
    this.name = new.target.name;
    this.code = code;
    this.statusCode = statusCode;
    this.status = statusCode;
    this.retryable = retryable;
    this.details = options.details === undefined ? [] : [...options.details];
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ProductValidationError extends ProductError {
  readonly errors: readonly ValidationFieldError[];
  readonly fields: readonly ValidationFieldError[];

  constructor(
    detailsOrMessage: readonly ValidationFieldError[] | string = [],
    messageOrDetails?: string | readonly ValidationFieldError[],
  ) {
    let details: readonly ValidationFieldError[] = [];
    let message = 'La solicitud contiene campos invalidos.';

    if (typeof detailsOrMessage === 'string') {
      message = detailsOrMessage;
      if (Array.isArray(messageOrDetails)) {
        details = messageOrDetails;
      }
    } else {
      details = detailsOrMessage;
      if (typeof messageOrDetails === 'string') {
        message = messageOrDetails;
      }
    }

    super(message, 'VALIDATION_ERROR', 400, false, { details });
    this.errors = this.details;
    this.fields = this.details;
  }
}

export class ProductNotFoundError extends ProductError {
  readonly productId: string;

  constructor(productId: string, message?: string) {
    super(
      message ?? `No existe un producto con id "${productId}".`,
      'PRODUCT_NOT_FOUND',
      404,
      false,
    );
    this.productId = productId;
  }
}

export class DuplicateProductError extends ProductError {
  readonly productName: string;

  constructor(productName: string, message?: string) {
    super(
      message ?? `Ya existe un producto con el nombre "${productName}".`,
      'DUPLICATE_PRODUCT',
      409,
      false,
    );
    this.productName = productName;
  }
}

export class PersistenceError extends ProductError {
  readonly context?: PersistenceOperationContext;

  constructor(
    message: string,
    code: ProductErrorCode,
    statusCode: number,
    retryable: boolean,
    context?: PersistenceOperationContext,
    cause?: unknown,
  ) {
    super(message, code, statusCode, retryable, { cause });
    this.context = context;
  }
}

interface NormalizedPersistenceFailure {
  readonly message: string;
  readonly context?: PersistenceOperationContext;
  readonly cause?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isPersistenceOperationContext(
  value: unknown,
): value is PersistenceOperationContext {
  return isRecord(value) && typeof value.operation === 'string';
}

function isErrorOptions(value: unknown): value is { cause?: unknown } {
  return isRecord(value) && 'cause' in value;
}

function normalizePersistenceFailureArguments(
  defaultMessage: string,
  first?: unknown,
  second?: unknown,
  third?: unknown,
): NormalizedPersistenceFailure {
  let message = defaultMessage;
  let context: PersistenceOperationContext | undefined;
  let cause: unknown = third;

  if (typeof first === 'string') {
    message = first;
  } else if (isPersistenceOperationContext(first)) {
    context = first;
  } else if (isErrorOptions(first)) {
    cause = first.cause;
  } else if (first !== undefined && second === undefined && third === undefined) {
    cause = first;
  }

  if (typeof second === 'string') {
    message = second;
  } else if (isPersistenceOperationContext(second)) {
    context = second;
  } else if (isErrorOptions(second)) {
    cause = second.cause;
  } else if (second !== undefined) {
    cause = second;
  }

  if (isErrorOptions(third)) {
    cause = third.cause;
  }

  return { message, context, cause };
}

export class PersistenceUnavailableError extends PersistenceError {
  constructor(first?: unknown, second?: unknown, third?: unknown) {
    const failure = normalizePersistenceFailureArguments(
      'El almacenamiento de productos no esta disponible temporalmente.',
      first,
      second,
      third,
    );
    super(
      failure.message,
      'PERSISTENCE_UNAVAILABLE',
      503,
      true,
      failure.context,
      failure.cause,
    );
  }
}

export class UnknownPersistenceError extends PersistenceError {
  constructor(first?: unknown, second?: unknown, third?: unknown) {
    const failure = normalizePersistenceFailureArguments(
      'La operacion de persistencia del producto fallo de forma inesperada.',
      first,
      second,
      third,
    );
    super(
      failure.message,
      'PERSISTENCE_FAILURE',
      500,
      false,
      failure.context,
      failure.cause,
    );
  }
}

export {
  ProductValidationError as ValidationError,
  ProductValidationError as InvalidProductError,
  ProductNotFoundError as NotFoundError,
  ProductNotFoundError as ProductDoesNotExistError,
  DuplicateProductError as ProductAlreadyExistsError,
  DuplicateProductError as DuplicateProductNameError,
  PersistenceUnavailableError as RetryablePersistenceError,
  PersistenceUnavailableError as PersistenceUnavailableException,
  UnknownPersistenceError as PersistenceFailureError,
  UnknownPersistenceError as PersistentOperationError,
};