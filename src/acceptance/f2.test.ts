import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';
import { Clock } from '../application/ports/clock';
import { IdGenerator } from '../application/ports/id-generator';
import { ProductService } from '../application/services/product-service';
import { ProductNotFoundError } from '../domain/errors/product-errors';
import { Product } from '../domain/models/product';
import { PersistenceErrorTranslator } from '../domain/ports/persistence-error-translator';
import { ProductRepository } from '../domain/ports/product-repository';
import { DynamoProductRepository } from '../infrastructure/persistence/dynamodb/dynamo-product-repository';

const NOW = new Date('2024-05-01T10:00:00.000Z');
const NOW_ISO = NOW.toISOString();
const CREATED_AT = '2024-04-01T09:00:00.000Z';

function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 'p-1',
    name: 'Teclado',
    description: 'Teclado mecanico',
    price: 120,
    stock: 8,
    category: 'perifericos',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    ...overrides,
  };
}

function clockAt(date: Date): Clock {
  return { now: () => date } as unknown as Clock;
}

function idsReturning(id: string): IdGenerator {
  return { generate: () => id } as unknown as IdGenerator;
}

function emptyRepository(overrides: Record<string, unknown> = {}): ProductRepository {
  return {
    create: jest.fn(async (product: Product) => product),
    findById: jest.fn(async (_id: string) => null),
    findAll: jest.fn(async () => [] as Product[]),
    update: jest.fn(async (product: Product) => product),
    delete: jest.fn(async (_id: string) => true),
    findByNormalizedName: jest.fn(async (_name: string) => null),
    ...overrides,
  } as unknown as ProductRepository;
}

function buildRepository(send: jest.Mock, translate: jest.Mock): DynamoProductRepository {
  return new DynamoProductRepository(
    { send } as unknown as DynamoDBDocumentClient,
    'products-table',
    { translate } as unknown as PersistenceErrorTranslator,
  );
}

function passthroughTranslator(): jest.Mock {
  return jest.fn((error: unknown) => error);
}

describe('ProductService - fase f2', () => {
  it('createAssignsIdentityAndTimestamps', async () => {
    const create = jest.fn(async (product: Product) => product);
    const repository = emptyRepository({ create });
    const service = new ProductService(repository, idsReturning('p-1'), clockAt(NOW));

    const created = await service.create({ name: 'Teclado', price: 120, stock: 8 });

    expect(created.id).toBe('p-1');
    expect(created.createdAt).toBe(NOW_ISO);
    expect(created.updatedAt).toBe(NOW_ISO);
    expect(create).toHaveBeenCalledTimes(1);
    expect(create.mock.calls[0][0]).toMatchObject({
      id: 'p-1',
      name: 'Teclado',
      price: 120,
      stock: 8,
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    });
  });

  it('listReturnsRepositoryProducts', async () => {
    const products = [makeProduct(), makeProduct({ id: 'p-2', name: 'Mouse' })];
    const findAll = jest.fn(async () => products);
    const service = new ProductService(emptyRepository({ findAll }), idsReturning('p-1'), clockAt(NOW));

    const result = await service.list();

    expect(result).toEqual(products);
    expect(findAll).toHaveBeenCalledTimes(1);
  });

  it('updateRefreshesTimestampAndPersistsChanges', async () => {
    const existing = makeProduct({ id: 'p-9', name: 'Monitor', price: 300, stock: 2 });
    const update = jest.fn(async (product: Product) => product);
    const repository = emptyRepository({
      findById: jest.fn(async (id: string) => (id === 'p-9' ? existing : null)),
      update,
    });
    const service = new ProductService(repository, idsReturning('p-1'), clockAt(NOW));

    const updated = await service.update('p-9', { price: 275 });

    expect(update).toHaveBeenCalledTimes(1);
    const sent = update.mock.calls[0][0] as Product;
    expect(sent).toMatchObject({
      id: 'p-9',
      name: 'Monitor',
      price: 275,
      stock: 2,
      createdAt: existing.createdAt,
      updatedAt: NOW_ISO,
    });
    expect(updated).toEqual(sent);
  });

  it('deleteRemovesExistingProduct', async () => {
    const deleteFn = jest.fn(async (_id: string) => true);
    const service = new ProductService(
      emptyRepository({ delete: deleteFn }),
      idsReturning('p-1'),
      clockAt(NOW),
    );

    const result = await service.remove('p-1');

    expect(deleteFn).toHaveBeenCalledTimes(1);
    expect(deleteFn).toHaveBeenCalledWith('p-1');
    expect(result).toBeUndefined();
  });

  it('getMissingThrowsProductNotFound', async () => {
    const repository = emptyRepository({ findById: jest.fn(async (_id: string) => null) });
    const service = new ProductService(repository, idsReturning('p-1'), clockAt(NOW));

    const error = await service
      .getById('p-404')
      .then(() => null)
      .catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ProductNotFoundError);
    expect((error as ProductNotFoundError).productId).toBe('p-404');
  });

  it('updateMissingPropagatesProductNotFound', async () => {
    const existing = makeProduct({ id: 'p-9' });
    const notFound = new ProductNotFoundError('p-9');
    const update = jest.fn(async (_product: Product) => {
      throw notFound;
    });
    const repository = emptyRepository({
      findById: jest.fn(async () => existing),
      update,
    });
    const service = new ProductService(repository, idsReturning('p-1'), clockAt(NOW));

    const error = await service
      .update('p-9', { price: 10 })
      .then(() => null)
      .catch((caught: unknown) => caught);

    expect(error).toBe(notFound);
    expect(update).toHaveBeenCalledTimes(1);
  });
});

describe('DynamoProductRepository - fase f2', () => {
  it('createUsesConditionalPutAndMapsProduct', async () => {
    const send = jest.fn(async (_command: unknown) => ({}));
    const repository = buildRepository(send, passthroughTranslator());
    const product = makeProduct();

    await repository.create(product);

    const command = send.mock.calls[0][0] as PutCommand;
    expect(command).toBeInstanceOf(PutCommand);
    expect(command.input.TableName).toBe('products-table');
    expect(command.input.ConditionExpression).toBe('attribute_not_exists(id)');
    expect(command.input.Item).toMatchObject({
      id: product.id,
      name: product.name,
      normalizedName: 'teclado',
      price: product.price,
      stock: product.stock,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    });
  });

  it('getMapsStoredItem', async () => {
    const storedItem = {
      id: 'p-1',
      name: 'Teclado',
      price: 120,
      stock: 8,
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      normalizedName: 'teclado',
    };
    const send = jest.fn(async (_command: unknown) => ({ Item: storedItem }));
    const repository = buildRepository(send, passthroughTranslator());

    const product = await repository.getById('p-1');

    const command = send.mock.calls[0][0] as GetCommand;
    expect(command).toBeInstanceOf(GetCommand);
    expect(command.input.TableName).toBe('products-table');
    expect(command.input.Key).toEqual({ id: 'p-1' });
    expect(product).toEqual({
      id: 'p-1',
      name: 'Teclado',
      price: 120,
      stock: 8,
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
    });
  });

  it('listMapsStoredItems', async () => {
    const items = [
      {
        id: 'p-1',
        name: 'Teclado',
        price: 120,
        stock: 8,
        createdAt: CREATED_AT,
        updatedAt: CREATED_AT,
      },
      {
        id: 'p-2',
        name: 'Mouse',
        price: 45,
        stock: 20,
        createdAt: CREATED_AT,
        updatedAt: CREATED_AT,
      },
    ];
    const send = jest.fn(async (_command: unknown) => ({ Items: items }));
    const repository = buildRepository(send, passthroughTranslator());

    const products = await repository.list();

    const command = send.mock.calls[0][0] as ScanCommand;
    expect(command).toBeInstanceOf(ScanCommand);
    expect(command.input.TableName).toBe('products-table');
    expect(products.map((product) => product.id)).toEqual(['p-1', 'p-2']);
    expect(products[1]).toMatchObject({ name: 'Mouse', price: 45, stock: 20 });
  });

  it('updateUsesConditionalWriteAndReturnsProduct', async () => {
    const updatedAt = '2024-05-02T10:00:00.000Z';
    const attributes = {
      id: 'p-1',
      name: 'Teclado',
      price: 99,
      stock: 3,
      createdAt: CREATED_AT,
      updatedAt,
      normalizedName: 'teclado',
    };
    const send = jest.fn(async (_command: unknown) => ({ Attributes: attributes }));
    const repository = buildRepository(send, passthroughTranslator());

    const updated = await repository.update('p-1', { price: 99, stock: 3 }, updatedAt);

    const command = send.mock.calls[0][0] as UpdateCommand;
    expect(command).toBeInstanceOf(UpdateCommand);
    expect(command.input.TableName).toBe('products-table');
    expect(command.input.Key).toEqual({ id: 'p-1' });
    expect(command.input.ConditionExpression).toBe('attribute_exists(id)');
    expect(command.input.ReturnValues).toBe('ALL_NEW');
    expect(command.input.UpdateExpression).toContain('price = :price');
    expect(command.input.UpdateExpression).toContain('stock = :stock');
    expect(command.input.UpdateExpression).toContain('updatedAt = :updatedAt');
    expect(command.input.UpdateExpression).not.toContain('#name');
    expect(command.input.ExpressionAttributeValues).toMatchObject({
      ':price': 99,
      ':stock': 3,
      ':updatedAt': updatedAt,
    });
    expect(updated).toEqual({
      id: 'p-1',
      name: 'Teclado',
      price: 99,
      stock: 3,
      createdAt: CREATED_AT,
      updatedAt,
    });
  });

  it('duplicateCreateTranslatesConditionalFailure', async () => {
    const sdkError = Object.assign(new Error('conditional'), {
      name: 'ConditionalCheckFailedException',
    });
    const duplicate = Object.assign(new Error('duplicate'), {
      name: 'ProductAlreadyExistsError',
    });
    const send = jest.fn(async (_command: unknown) => {
      throw sdkError;
    });
    const translate = jest.fn((_error: unknown, _context: unknown) => duplicate);
    const repository = buildRepository(send, translate);

    const error = await repository
      .create(makeProduct())
      .then(() => null)
      .catch((caught: unknown) => caught);

    expect(error).toBe(duplicate);
    expect(translate).toHaveBeenCalledTimes(1);
    const [received, context] = translate.mock.calls[0];
    expect(received).toBe(sdkError);
    expect(context).toMatchObject({
      operation: 'create',
      tableName: 'products-table',
      productId: 'p-1',
    });
  });

  it('conditionalUpdateTranslatesNotFound', async () => {
    const sdkError = Object.assign(new Error('conditional'), {
      name: 'ConditionalCheckFailedException',
    });
    const notFound = Object.assign(new Error('not found'), {
      name: 'ProductNotFoundError',
    });
    const send = jest.fn(async (_command: unknown) => {
      throw sdkError;
    });
    const translate = jest.fn((_error: unknown, _context: unknown) => notFound);
    const repository = buildRepository(send, translate);

    const error = await repository
      .update('p-9', { price: 10 }, NOW_ISO)
      .then(() => null)
      .catch((caught: unknown) => caught);

    expect(error).toBe(notFound);
    const [received, context] = translate.mock.calls[0];
    expect(received).toBe(sdkError);
    expect(context).toMatchObject({
      operation: 'update',
      tableName: 'products-table',
      productId: 'p-9',
    });
  });

  it('conditionalDeleteTranslatesNotFound', async () => {
    const sdkError = Object.assign(new Error('conditional'), {
      name: 'ConditionalCheckFailedException',
    });
    const notFound = Object.assign(new Error('not found'), {
      name: 'ProductNotFoundError',
    });
    const send = jest.fn(async (_command: unknown) => {
      throw sdkError;
    });
    const translate = jest.fn((_error: unknown, _context: unknown) => notFound);
    const repository = buildRepository(send, translate);

    const error = await repository
      .delete('p-9')
      .then(() => null)
      .catch((caught: unknown) => caught);

    expect(error).toBe(notFound);
    const [received, context] = translate.mock.calls[0];
    expect(received).toBe(sdkError);
    expect(context).toMatchObject({
      operation: 'delete',
      tableName: 'products-table',
      productId: 'p-9',
    });
  });

  it('clientFailureTranslatesUnavailable', async () => {
    const sdkError = Object.assign(new Error('throttled'), {
      name: 'ProvisionedThroughputExceededException',
    });
    const unavailable = Object.assign(new Error('unavailable'), {
      name: 'ProductRepositoryUnavailableError',
    });
    const send = jest.fn(async (_command: unknown) => {
      throw sdkError;
    });
    const translate = jest.fn((_error: unknown, _context: unknown) => unavailable);
    const repository = buildRepository(send, translate);

    const error = await repository
      .getById('p-1')
      .then(() => null)
      .catch((caught: unknown) => caught);

    expect(error).toBe(unavailable);
    expect(send).toHaveBeenCalledTimes(1);
    expect(translate).toHaveBeenCalledTimes(1);
    const [received, context] = translate.mock.calls[0];
    expect(received).toBe(sdkError);
    expect(context).toMatchObject({
      tableName: 'products-table',
      productId: 'p-1',
    });
    expect((context as { operation: string }).operation).toEqual(expect.any(String));
  });
});