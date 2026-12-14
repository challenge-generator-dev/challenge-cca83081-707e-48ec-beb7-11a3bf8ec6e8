import type {
  CreateProductInput,
  Product,
  UpdateProductInput,
} from '../../domain/models/product';

/**
 * Puerto de entrada de la capa de aplicacion.
 *
 * Define las operaciones que el adaptador HTTP puede invocar sin conocer
 * detalles de Express, DynamoDB ni de los proveedores de identidad o tiempo.
 * Las implementaciones coordinan el repositorio y preservan las invariantes
 * del dominio; las entradas HTTP deben validarse antes de llegar aqui.
 */
export interface ProductUseCases {
  /** Crea un producto y devuelve la representacion persistida. */
  create(input: CreateProductInput): Promise<Product>;

  /** Obtiene todos los productos visibles para la tienda. */
  list(): Promise<Product[]>;

  /** Obtiene un producto por su identificador o rechaza si no existe. */
  getById(id: string): Promise<Product>;

  /** Aplica los cambios permitidos y devuelve el producto actualizado. */
  update(id: string, input: UpdateProductInput): Promise<Product>;

  /** Elimina un producto existente sin devolver contenido. */
  remove(id: string): Promise<void>;
}

/** Alias semantico para los adaptadores que nombran el puerto por su direccion. */
export type ProductUseCasePort = ProductUseCases;

/** Token de inyeccion para enlazar el puerto con su implementacion. */
export const PRODUCT_USE_CASES = Symbol('ProductUseCases');