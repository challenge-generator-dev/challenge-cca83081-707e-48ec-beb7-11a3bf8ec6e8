// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductAlreadyExistsError, ProductNotFoundError, ProductError as ProductPersistenceError, ProductError as ProductRepositoryUnavailableError } from '../errors/product-errors';
import type { PersistenceOperationContext } from '../models/persistence-operation-context';
import type { PersistenceErrorTranslator } from '../ports/persistence-error-translator';

type ErrorRecord = Record<string, unknown>;
type FlexibleErrorConstructor = new (
  message: string,
  context: PersistenceOperationContext,
  cause: unknown,
) => Error;
type AlreadyExistsConstructor = new (
  productId: string,
  message: string,
) => Error;

const THROTTLING_FAILURE_NAMES: ReadonlySet<string> = new Set([
  'ProvisionedThroughputExceededException',
  'RequestLimitExceeded',
  'ThrottlingException',
  'Throttling',
  'TooManyRequestsException',
  'RequestThrottled',
  'RequestThrottledException',
  'LimitExceededException',
]);

/**
 * Traduce fallos de DynamoDB a errores de dominio sin acoplarse al SDK.
 * La clasificacion usa unicamente nombre, codigos de cancelacion y metadatos.
 */
export class ProductErrorTranslator implements PersistenceErrorTranslator {
  translate(error: unknown, context: PersistenceOperationContext): Error {
    throw new Error('TODO(reto): translate');
  }

  isConditionalFailure(error: unknown): boolean {
    throw new Error('TODO(reto): isConditionalFailure');
  }

  isThrottlingFailure(error: unknown): boolean {
    throw new Error('TODO(reto): isThrottlingFailure');
  }

  private alreadyExists(
    error: unknown,
    context: PersistenceOperationContext,
  ): Error {
    throw new Error('TODO(reto): alreadyExists');
  }

  private notFound(
    error: unknown,
    context: PersistenceOperationContext,
  ): Error {
    throw new Error('TODO(reto): notFound');
  }

  private persistenceFailure(
    message: string,
    error: unknown,
    context: PersistenceOperationContext,
  ): Error {
    throw new Error('TODO(reto): persistenceFailure');
  }

  private buildFlexibleError(
    errorType: unknown,
    message: string,
    context: PersistenceOperationContext,
    cause: unknown,
  ): Error {
    throw new Error('TODO(reto): buildFlexibleError');
  }

  private finalize(
    target: Error,
    message: string,
    context: PersistenceOperationContext,
    cause: unknown,
    retryable?: boolean,
  ): Error {
    throw new Error('TODO(reto): finalize');
  }

  private setOwnProperty(
    target: Error,
    property: string,
    value: unknown,
  ): void {
    throw new Error('TODO(reto): setOwnProperty');
  }

  private productIdOf(context: PersistenceOperationContext): string {
    throw new Error('TODO(reto): productIdOf');
  }

  private readErrorName(error: unknown): string {
    throw new Error('TODO(reto): readErrorName');
  }

  private normalizeErrorName(rawName: string): string {
    throw new Error('TODO(reto): normalizeErrorName');
  }

  private readHttpStatus(error: unknown): number | undefined {
    throw new Error('TODO(reto): readHttpStatus');
  }

  private cancellationCodes(error: unknown): string[] {
    throw new Error('TODO(reto): cancellationCodes');
  }

  private asRecord(value: unknown): ErrorRecord | null {
    throw new Error('TODO(reto): asRecord');
  }
}