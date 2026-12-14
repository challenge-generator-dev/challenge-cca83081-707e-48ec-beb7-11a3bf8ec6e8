import type { Product } from '../models/product';

export interface ProductRepository {
  create(product: Product): Promise<Product | void>;
  findById(id: string): Promise<Product | null | undefined>;
  findAll(): Promise<Product[]>;
  update(product: Product): Promise<Product | void>;
  delete(id: string): Promise<void | boolean>;
  findByNormalizedName(
    normalizedName: string,
  ): Promise<Product | null | undefined>;
}

export interface ProductRepositoryPort extends ProductRepository {}

export const PRODUCT_REPOSITORY = Symbol('ProductRepository');
export const PRODUCT_REPOSITORY_TOKEN = PRODUCT_REPOSITORY;