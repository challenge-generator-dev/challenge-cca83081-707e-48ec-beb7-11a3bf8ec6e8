import { createServer, type Server } from 'node:http';

import {
  DynamoDBClient,
  type DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import express, {
  type Express,
  type NextFunction,
  type Request,
  type Response,
} from 'express';

import type { Clock } from './application/ports/clock';
import type { AppConfig } from './config/environment';
import { ProductErrorTranslator } from './domain/services/product-error-translator';
import { ProductInputValidator } from './domain/services/product-input-validator';
import { DynamoProductRepository } from './infrastructure/persistence/dynamodb/dynamo-product-repository';
import { SystemClock } from './infrastructure/providers/system-clock';
import { UuidIdGenerator } from './infrastructure/providers/uuid-id-generator';
import { ProductApi } from './interfaces/http/product-api';

export interface ApplicationComposition {
  readonly app: Express;
  readonly config: AppConfig;
}

export interface RunningHttpServer {
  readonly server: Server;
  readonly port: number;
  close(): Promise<void>;
}

interface DynamoClientOptions {
  readonly region: string;
  readonly endpoint?: string;
}

type EnvironmentLoader = (env: NodeJS.ProcessEnv) => AppConfig;

type DocumentClientFactory = (
  options: DynamoClientOptions,
) => DynamoDBDocumentClient;

const DEFAULT_PORT = 3000;
const DEFAULT_AWS_REGION = 'us-east-1';
const DEFAULT_TABLE_NAME = 'products';
const DEFAULT_DYNAMODB_ENDPOINT = 'http://localhost:8000';
const SERVICE_NAME = 'product-api';

/**
 * Compone la aplicacion sin abrir conexiones externas. El cliente de DynamoDB
 * se construye sin llamadas de red; la primera operacion real ocurre cuando
 * llega una peticion al API.
 */
export function createApplication(
  env: NodeJS.ProcessEnv = process.env,
  environmentLoader: EnvironmentLoader = loadEnvironment,
  documentClientFactory: DocumentClientFactory = createDocumentClient,
): ApplicationComposition {
  const config = environmentLoader(env);
  const documentClient = documentClientFactory({
    region: config.awsRegion,
    endpoint: config.dynamodbEndpoint,
  });

  const errorTranslator = new ProductErrorTranslator();
  const validator = new ProductInputValidator();
  const repository = new DynamoProductRepository(
    documentClient,
    config.dynamodbTableName,
    errorTranslator,
  );
  const productApi = new ProductApi(
    buildProductUseCases(repository, createClockPort()),
    validator,
  );
  const app = createHttpApplication(productApi);

  return { app, config };
}

export async function startServer(
  env: NodeJS.ProcessEnv = process.env,
  environmentLoader: EnvironmentLoader = loadEnvironment,
  documentClientFactory: DocumentClientFactory = createDocumentClient,
): Promise<RunningHttpServer> {
  const { app, config } = createApplication(
    env,
    environmentLoader,
    documentClientFactory,
  );
  const server = createServer(app);

  await listen(server, config.port);

  return createRunningServer(
    server,
    resolveListeningPort(server, config.port),
  );
}

export const startHttpServer = startServer;
export const composeApplication = createApplication;

function buildProductUseCases(
  repository: DynamoProductRepository,
  clock: Clock,
): import('./application/ports/product-use-cases').ProductUseCases {
  // Import diferido para mantener el composition root como unico punto de cableado.
  const { ProductService } = require('./application/services/product-service') as typeof import('./application/services/product-service');
  return new ProductService(repository, new UuidIdGenerator(), clock);
}

function loadEnvironment(env: NodeJS.ProcessEnv): AppConfig {
  return {
    port: readPort(env.PORT),
    awsRegion:
      readText(env.AWS_REGION) ??
      readText(env.AWS_DEFAULT_REGION) ??
      DEFAULT_AWS_REGION,
    dynamodbTableName:
      readText(env.DYNAMODB_TABLE_NAME) ??
      readText(env.DYNAMODB_TABLE) ??
      DEFAULT_TABLE_NAME,
    dynamodbEndpoint:
      readEndpoint(env.DYNAMODB_ENDPOINT) ?? DEFAULT_DYNAMODB_ENDPOINT,
  };
}

function readText(value: string | undefined): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

function readPort(value: string | undefined): number {
  const rawPort = readText(value);
  if (!rawPort) {
    return DEFAULT_PORT;
  }

  const port = Number(rawPort);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    return DEFAULT_PORT;
  }

  return port;
}

function readEndpoint(value: string | undefined): string | undefined {
  const rawEndpoint = readText(value);
  if (!rawEndpoint) {
    return undefined;
  }

  try {
    const endpoint = new URL(rawEndpoint);
    if (endpoint.protocol !== 'http:' && endpoint.protocol !== 'https:') {
      return undefined;
    }
    return rawEndpoint;
  } catch {
    return undefined;
  }
}

function createDocumentClient(
  options: DynamoClientOptions,
): DynamoDBDocumentClient {
  const clientConfig: DynamoDBClientConfig = {
    region: options.region,
  };

  if (options.endpoint) {
    clientConfig.endpoint = options.endpoint;
  }

  const lowLevelClient = new DynamoDBClient(clientConfig);

  return DynamoDBDocumentClient.from(lowLevelClient, {
    marshallOptions: {
      removeUndefinedValues: true,
    },
  });
}

/**
 * El puerto de aplicacion trabaja con Date. El adaptador normaliza la
 * representacion entregada por SystemClock para preservar esa frontera.
 */
function createClockPort(): Clock {
  const systemClock = new SystemClock();

  return {
    now: (): Date => {
      const currentValue: unknown = systemClock.now();

      if (currentValue instanceof Date) {
        return currentValue;
      }

      if (
        typeof currentValue === 'string' ||
        typeof currentValue === 'number'
      ) {
        const parsed = new Date(currentValue);
        if (!Number.isNaN(parsed.getTime())) {
          return parsed;
        }
      }

      return new Date();
    },
  };
}

function createHttpApplication(productApi: ProductApi): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.get(['/health', '/api/health'], (_request, response) => {
    response.status(200).json({
      status: 'ok',
      service: SERVICE_NAME,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/', (_request, response) => {
    response.status(200).json({
      service: SERVICE_NAME,
      health: '/health',
      products: '/api/products',
    });
  });

  app.use('/api/products', productApi.router);

  app.use((request, response) => {
    response.status(404).json({
      error: 'not_found',
      code: 'ROUTE_NOT_FOUND',
      message: `Route ${request.method} ${request.originalUrl} was not found`,
    });
  });

  app.use(
    (
      error: unknown,
      _request: Request,
      response: Response,
      next: NextFunction,
    ): void => {
      if (response.headersSent) {
        next(error);
        return;
      }

      productApi.handleError(error, response);
    },
  );

  return app;
}

function listen(server: Server, port: number): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    const onError = (error: Error): void => {
      server.off('listening', onListening);
      reject(error);
    };

    const onListening = (): void => {
      server.off('error', onError);
      resolve();
    };

    server.once('error', onError);
    server.once('listening', onListening);
    server.listen(port);
  });
}

function resolveListeningPort(server: Server, fallback: number): number {
  const address = server.address();

  if (address !== null && typeof address === 'object') {
    return address.port;
  }

  return fallback;
}

function createRunningServer(
  server: Server,
  port: number,
): RunningHttpServer {
  let closing: Promise<void> | null = null;

  return {
    server,
    port,
    close: (): Promise<void> => {
      if (closing) {
        return closing;
      }

      closing = new Promise<void>((resolve, reject) => {
        server.close((error) => {
          if (error) {
            reject(error);
            return;
          }

          resolve();
        });
      });

      return closing;
    },
  };
}