import type {
  CreateProductInput,
  UpdateProductInput,
} from '../../domain/models/product';

/**
 * Puerto de validacion de entradas del nucleo.
 *
 * Recibe valores desconocidos porque la frontera HTTP no puede confiar en la
 * forma del cuerpo de una peticion. Cada operacion devuelve una entrada tipada
 * y normalizada o lanza ProductValidationError con detalles por campo.
 */
export interface ProductValidation {
  /**
   * Valida una creacion: nombre obligatorio, precio finito no negativo,
   * stock entero no negativo y rechazo de propiedades desconocidas.
   */
  validateCreate(input: unknown): CreateProductInput;

  /**
   * Valida una modificacion con las mismas reglas de valores y exige al menos
   * una propiedad modificable antes de devolver la entrada tipada.
   */
  validateUpdate(input: unknown): UpdateProductInput;
}

/** Alias para adaptadores que distinguen explicitamente el puerto de salida. */
export type ProductValidationPort = ProductValidation;

/** Token de inyeccion para registrar el validador sin acoplar su implementacion. */
export const PRODUCT_VALIDATION = Symbol('ProductValidation');