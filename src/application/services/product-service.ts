// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Clock } from '../ports/clock';
import { IdGenerator } from '../ports/id-generator';
import { DuplicateProductError, ProductNotFoundError } from '../../domain/errors/product-errors';
import {
  CreateProductInput,
  Product,
  UpdateProductInput,
  normalizeProductName,
} from '../../domain/models/product';
import { ProductRepository } from '../../domain/ports/product-repository';

/**
 * Servicio de aplicacion que orquesta el ciclo de vida de los productos.
 * La persistencia se delega siempre en ProductRepository para que las
 * invariantes de negocio no dependan de DynamoDB ni de Express.
 */
export class ProductService {
  constructor(
    private readonly repository: ProductRepository,
    private readonly ids: IdGenerator,
    private readonly clock: Clock,
  ) {}

  async create(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async getById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getById');
  }

  async update(id: string, input: UpdateProductInput): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async remove(id: string): Promise<void> {
    throw new Error('TODO(reto): remove');
  }
}

function nextIdentifier(ids: IdGenerator): string {
  throw new Error('TODO(reto): nextIdentifier');
}

function readInstant(clock: Clock): string {
  throw new Error('TODO(reto): readInstant');
}