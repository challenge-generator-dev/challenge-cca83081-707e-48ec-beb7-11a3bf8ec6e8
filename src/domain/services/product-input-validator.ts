// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ProductValidation } from '../../application/ports/product-validation';
import { ProductValidationError } from '../errors/product-errors';
import {
  normalizeProductName,
  type CreateProductInput,
  type UpdateProductInput,
  type ValidationFieldError,
} from '../models/product';

/**
 * Valida y normaliza las entradas del dominio sin acoplarse al transporte
 * HTTP ni al mecanismo de persistencia.
 */
export class ProductInputValidator implements ProductValidation {
  validateCreate(input: unknown): CreateProductInput {
    throw new Error('TODO(reto): validateCreate');
  }

  validateUpdate(input: unknown): UpdateProductInput {
    throw new Error('TODO(reto): validateUpdate');
  }

  private assertValidValues(
    details: readonly ValidationFieldError[],
  ): void {
    throw new Error('TODO(reto): assertValidValues');
  }

  private asRecord(
    input: unknown,
    details: ValidationFieldError[],
  ): Record<string, unknown> {
    throw new Error('TODO(reto): asRecord');
  }

  private rejectUnknownFields(
    source: Record<string, unknown>,
    details: ValidationFieldError[],
  ): void {
    throw new Error('TODO(reto): rejectUnknownFields');
  }

  private isKnownField(field: string): boolean {
    throw new Error('TODO(reto): isKnownField');
  }

  private hasValue(
    source: Record<string, unknown>,
    field: string,
  ): boolean {
    throw new Error('TODO(reto): hasValue');
  }

  private readName(
    value: unknown,
    details: ValidationFieldError[],
  ): string | undefined {
    throw new Error('TODO(reto): readName');
  }

  private readPrice(
    value: unknown,
    details: ValidationFieldError[],
  ): number | undefined {
    throw new Error('TODO(reto): readPrice');
  }

  private readStock(
    value: unknown,
    details: ValidationFieldError[],
  ): number | undefined {
    throw new Error('TODO(reto): readStock');
  }

  private readOptionalText(
    value: unknown,
    field: 'description' | 'category',
    label: string,
    details: ValidationFieldError[],
  ): string | undefined {
    throw new Error('TODO(reto): readOptionalText');
  }
}