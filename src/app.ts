import express, {
  type ErrorRequestHandler,
  type Express,
  type NextFunction,
  type Request,
  type RequestHandler,
  type Response,
} from 'express';
import type {
  ProductApi,
  ProductApiErrorResponse,
} from './interfaces/http/product-api';

export interface AppDependencies {
  readonly productApi: ProductApi;
  readonly serviceName?: string;
}

interface HealthResponse {
  readonly status: 'ok';
  readonly service: string;
  readonly timestamp: string;
  readonly uptimeSeconds: number;
}

const DEFAULT_SERVICE_NAME = 'product-crud-api';
const JSON_BODY_LIMIT = '1mb';

export function createApp(dependencies: AppDependencies): Express {
  const app = express();
  const serviceName = dependencies.serviceName?.trim() || DEFAULT_SERVICE_NAME;

  app.disable('x-powered-by');
  app.use(express.json({ limit: JSON_BODY_LIMIT }));

  // La salud del proceso no consulta DynamoDB ni depende de servicios externos.
  app.get(['/health', '/api/health'], createHealthHandler(serviceName));
  app.get('/', (_request, response) => {
    respondJson(response, 200, {
      service: serviceName,
      status: 'ok',
      endpoints: {
        health: '/health',
        products: '/api/products',
      },
    });
  });

  app.use('/api/products', dependencies.productApi.router);
  app.use(createNotFoundHandler());
  app.use(createErrorHandler(serviceName));

  return app;
}

function createHealthHandler(serviceName: string): RequestHandler {
  return (_request, response) => {
    const body: HealthResponse = {
      status: 'ok',
      service: serviceName,
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
    };

    respondJson(response, 200, body);
  };
}

function createNotFoundHandler(): RequestHandler {
  return (request, response) => {
    const body: ProductApiErrorResponse = {
      error: 'NotFound',
      code: 'ROUTE_NOT_FOUND',
      message: `Route ${request.method} ${request.originalUrl} was not found.`,
      details: [],
      errors: [],
      retryable: false,
    };

    respondJson(response, 404, body);
  };
}

function createErrorHandler(serviceName: string): ErrorRequestHandler {
  return (
    error: unknown,
    request: Request,
    response: Response,
    next: NextFunction,
  ): void => {
    if (response.headersSent) {
      next(error);
      return;
    }

    const statusCode = resolveErrorStatus(error);
    const body = buildErrorResponse(statusCode);

    if (statusCode >= 500) {
      console.error(`[${serviceName}] unhandled request error`, {
        method: request.method,
        path: request.originalUrl,
        error,
      });
    }

    respondJson(response, statusCode, body);
  };
}

function buildErrorResponse(statusCode: number): ProductApiErrorResponse {
  if (statusCode === 400) {
    return {
      error: 'BadRequest',
      code: 'INVALID_JSON_BODY',
      message: 'The request body contains invalid JSON.',
      details: [],
      errors: [],
      retryable: false,
    };
  }

  if (statusCode === 413) {
    return {
      error: 'PayloadTooLarge',
      code: 'PAYLOAD_TOO_LARGE',
      message: 'The request body exceeds the configured size limit.',
      details: [],
      errors: [],
      retryable: false,
    };
  }

  if (statusCode >= 500) {
    return {
      error: 'InternalServerError',
      code: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred while processing the request.',
      details: [],
      errors: [],
      retryable: statusCode === 503,
    };
  }

  return {
    error: 'RequestError',
    code: 'HTTP_ERROR',
    message: 'The request could not be processed.',
    details: [],
    errors: [],
    retryable: false,
  };
}

function resolveErrorStatus(error: unknown): number {
  if (typeof error !== 'object' || error === null) {
    return 500;
  }

  const candidate = error as Record<string, unknown>;

  if (candidate.type === 'entity.parse.failed') {
    return 400;
  }

  if (candidate.type === 'entity.too.large') {
    return 413;
  }

  const rawStatus = candidate.statusCode ?? candidate.status;

  if (
    typeof rawStatus === 'number' &&
    Number.isInteger(rawStatus) &&
    rawStatus >= 400 &&
    rawStatus <= 599
  ) {
    return rawStatus;
  }

  return 500;
}

function respondJson(
  response: Response,
  statusCode: number,
  body: unknown,
): void {
  response.statusCode = statusCode;
  response.json(body);
}

export default createApp;