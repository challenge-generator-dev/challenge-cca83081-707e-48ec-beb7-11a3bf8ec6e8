import {
  ProductAlreadyExistsError,
  ProductNotFoundError,
} from '../domain/errors/product-errors';
import {
  Product,
  normalizeProductName,
} from '../domain/models/product';
import { ProductRepository } from '../domain/ports/product-repository';

/**
 * Doble de persistencia para las pruebas: reproduce las garantias que el
 * servicio espera de DynamoDB (unicidad funcional y escrituras condicionales)
 * sin red, credenciales ni estado compartido entre casos.
 */
export class InMemoryProductRepository implements ProductRepository {
  private readonly productsById = new Map<string, Product>();

  constructor(seed: readonly Product[] = []) {
    for (const product of seed) {
      this.productsById.set(product.id, this.copy(product));
    }
  }

  async create(product: Product): Promise<Product> {
    this.assertAvailableName(product.name, product.id);
    const stored = this.copy(product);
    this.productsById.set(stored.id, stored);
    return this.copy(stored);
  }

  async findById(id: string): Promise<Product | null> {
    const stored = this.productsById.get(id);
    return stored ? this.copy(stored) : null;
  }

  async findAll(): Promise<Product[]> {
    return Array.from(this.productsById.values(), (product) => this.copy(product));
  }

  async update(product: Product): Promise<Product> {
    const current = this.productsById.get(product.id);
    if (!current) {
      throw new ProductNotFoundError(product.id);
    }

    this.assertAvailableName(product.name, product.id);

    const stored: Product = {
      ...this.copy(product),
      createdAt: current.createdAt,
    };
    this.productsById.set(stored.id, stored);
    return this.copy(stored);
  }

  async delete(id: string): Promise<boolean> {
    if (!this.productsById.has(id)) {
      throw new ProductNotFoundError(id);
    }
    return this.productsById.delete(id);
  }

  async findByNormalizedName(normalizedName: string): Promise<Product | null> {
    const owner = this.findOwnerOf(normalizeProductName(normalizedName));
    return owner ? this.copy(owner) : null;
  }

  clear(): void {
    this.productsById.clear();
  }

  get size(): number {
    return this.productsById.size;
  }

  private assertAvailableName(name: string, productId: string): void {
    if (this.productsById.has(productId)) {
      throw new ProductAlreadyExistsError(name);
    }

    const owner = this.findOwnerOf(normalizeProductName(name));
    if (owner && owner.id !== productId) {
      throw new ProductAlreadyExistsError(name);
    }
  }

  private findOwnerOf(normalizedName: string): Product | undefined {
    for (const product of this.productsById.values()) {
      if (normalizeProductName(product.name) === normalizedName) {
        return product;
      }
    }
    return undefined;
  }

  private copy(product: Product): Product {
    return { ...product };
  }
}

export default InMemoryProductRepository;