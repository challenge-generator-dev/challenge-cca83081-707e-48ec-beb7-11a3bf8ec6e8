import { ProductErrorTranslator } from '../domain/services/product-error-translator';
import { ProductAlreadyExistsError, ProductNotFoundError, ProductError as ProductPersistenceError, ProductError as ProductRepositoryUnavailableError } from '../domain/errors/product-errors';
import type { PersistenceOperationContext } from '../domain/models/persistence-operation-context';

const translator = new ProductErrorTranslator();

function awsFailure(name: string, httpStatusCode = 400) {
  return {
    name,
    message: `${name}: fallo simulado`,
    $metadata: { httpStatusCode, requestId: 'req-acceptance' },
  };
}

describe('ProductErrorTranslator', () => {
  it('conditionalCreateBecomesAlreadyExists', () => {
    const context: PersistenceOperationContext = {
      operation: 'create',
      tableName: 'products',
      productId: 'p-1',
    };

    const translated = translator.translate(
      awsFailure('ConditionalCheckFailedException'),
      context,
    );

    expect(translated).toBeInstanceOf(ProductAlreadyExistsError);
    expect(translated.message).toContain('p-1');
  });

  it('conditionalUpdateOrDeleteBecomesNotFound', () => {
    for (const operation of ['update', 'delete'] as const) {
      const context: PersistenceOperationContext = {
        operation,
        tableName: 'products',
        productId: 'p-2',
      };

      const translated = translator.translate(
        awsFailure('ConditionalCheckFailedException'),
        context,
      );

      expect(translated).toBeInstanceOf(ProductNotFoundError);
      expect((translated as ProductNotFoundError).productId).toBe('p-2');
    }
  });

  it('throttlingBecomesRetryableUnavailable', () => {
    const context: PersistenceOperationContext = {
      operation: 'update',
      tableName: 'products',
      productId: 'p-3',
    };

    for (const name of [
      'ProvisionedThroughputExceededException',
      'RequestLimitExceeded',
      'ThrottlingException',
    ]) {
      const original = awsFailure(name, 429);
      const translated = translator.translate(original, context);

      expect(translated).toBeInstanceOf(ProductRepositoryUnavailableError);
      expect((translated as ProductRepositoryUnavailableError).retryable).toBe(
        true,
      );
      expect(translated.cause).toBe(original);
    }
  });

  it('unknownFailureBecomesPersistenceErrorWithCause', () => {
    const original = new Error('socket hang up');
    const context: PersistenceOperationContext = {
      operation: 'update',
      tableName: 'products',
      productId: 'p-9',
    };

    const translated = translator.translate(original, context);

    expect(translated).toBeInstanceOf(ProductPersistenceError);
    expect(translated).not.toBe(original);
    expect(translated.message).toContain('update');
    expect(translated.cause).toBe(original);
  });
});