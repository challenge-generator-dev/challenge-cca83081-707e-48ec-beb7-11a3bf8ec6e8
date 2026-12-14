export type KnownPersistenceOperation =
  | 'create'
  | 'list'
  | 'findAll'
  | 'getById'
  | 'findById'
  | 'update'
  | 'delete'
  | 'findByNormalizedName'
  | 'existsByNormalizedName';

export type PersistenceOperation =
  | KnownPersistenceOperation
  | (string & Record<never, never>);

export type PersistenceMetadata = Readonly<Record<string, unknown>>;

export interface PersistenceOperationContext {
  readonly operation: PersistenceOperation;
  readonly tableName: string;
  readonly productId?: string;
  readonly itemId?: string;
  readonly normalizedName?: string;
  readonly indexName?: string;
  readonly metadata?: PersistenceMetadata;
}

export type PersistenceContext = PersistenceOperationContext;

export function createPersistenceOperationContext(
  operation: PersistenceOperation,
  tableName: string,
  details: Omit<PersistenceOperationContext, 'operation' | 'tableName'> = {},
): PersistenceOperationContext {
  return {
    operation,
    tableName,
    ...details,
  };
}

export function describePersistenceOperation(
  context: PersistenceOperationContext,
): string {
  const target = context.productId ?? context.itemId;
  return target === undefined
    ? `${context.operation} sobre ${context.tableName}`
    : `${context.operation} sobre ${context.tableName} para el producto ${target}`;
}