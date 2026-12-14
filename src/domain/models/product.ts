export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  category?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductItem extends Product {
  normalizedName: string;
  entityType?: typeof PRODUCT_ENTITY_TYPE;
}

export interface CreateProductRequest {
  name: string;
  description?: string;
  price: number;
  stock: number;
  category?: string;
}

export interface UpdateProductRequest {
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
  category?: string;
}

export type CreateProductInput = CreateProductRequest;
export type UpdateProductInput = UpdateProductRequest;
export type CreateProductDTO = CreateProductRequest;
export type UpdateProductDTO = UpdateProductRequest;

export interface ProductList {
  items: Product[];
}

export interface ValidationFieldError {
  field: string;
  message: string;
}

export const PRODUCT_ENTITY_TYPE = 'PRODUCT' as const;

export function normalizeProductName(name: string): string {
  return name.trim().toLowerCase();
}

export function toProductItem(product: Product): ProductItem {
  return {
    ...product,
    entityType: PRODUCT_ENTITY_TYPE,
    normalizedName: normalizeProductName(product.name),
  };
}

export function toProduct(item: ProductItem): Product {
  return {
    id: item.id,
    name: item.name,
    ...(item.description !== undefined ? { description: item.description } : {}),
    price: item.price,
    stock: item.stock,
    ...(item.category !== undefined ? { category: item.category } : {}),
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

export const normalizeName = normalizeProductName;
export const mapProductItemToProduct = toProduct;
export const mapProductToProductItem = toProductItem;