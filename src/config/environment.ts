import { config as configureDotenv } from 'dotenv';

export interface AppConfig {
  readonly port: number;
  readonly awsRegion: string;
  readonly dynamodbTableName: string;
  readonly dynamodbEndpoint?: string;
}

export type EnvironmentConfig = AppConfig;

const DEFAULT_PORT = 3000;
const DEFAULT_AWS_REGION = 'us-east-1';
const DEFAULT_DYNAMODB_TABLE_NAME = 'products';

function parsePort(rawValue: string | undefined): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`PORT debe ser un entero entre 1 y 65535; se recibio "${rawValue}".`);
  }

  return port;
}

function parseRegion(rawValue: string | undefined): string {
  const region = rawValue?.trim() || DEFAULT_AWS_REGION;
  if (region.length > 64 || !/^[a-z0-9-]+$/i.test(region)) {
    throw new Error(`AWS_REGION no tiene un formato valido: "${region}".`);
  }
  return region;
}

function parseTableName(rawValue: string | undefined): string {
  const tableName = rawValue?.trim() || DEFAULT_DYNAMODB_TABLE_NAME;
  if (!/^[a-zA-Z0-9_.-]{3,255}$/.test(tableName)) {
    throw new Error(`DYNAMODB_TABLE_NAME no tiene un formato valido: "${tableName}".`);
  }
  return tableName;
}

function parseOptionalEndpoint(rawValue: string | undefined): string | undefined {
  const endpoint = rawValue?.trim();
  if (!endpoint) {
    return undefined;
  }

  let parsedEndpoint: URL;
  try {
    parsedEndpoint = new URL(endpoint);
  } catch {
    throw new Error(`DYNAMODB_ENDPOINT debe ser una URL absoluta: "${endpoint}".`);
  }

  if (parsedEndpoint.protocol !== 'http:' && parsedEndpoint.protocol !== 'https:') {
    throw new Error('DYNAMODB_ENDPOINT solo admite los protocolos http o https.');
  }

  return endpoint;
}

export function loadAppConfig(source: NodeJS.ProcessEnv = process.env): AppConfig {
  const port = parsePort(source.PORT);
  const awsRegion = parseRegion(source.AWS_REGION);
  const dynamodbTableName = parseTableName(source.DYNAMODB_TABLE_NAME);
  const dynamodbEndpoint = parseOptionalEndpoint(source.DYNAMODB_ENDPOINT);

  return {
    port,
    awsRegion,
    dynamodbTableName,
    ...(dynamodbEndpoint !== undefined ? { dynamodbEndpoint } : {}),
  };
}

export const loadEnvironment = loadAppConfig;
export const loadConfig = loadAppConfig;
export const getAppConfig = loadAppConfig;
export const createAppConfig = loadAppConfig;

configureDotenv();

export const appConfig: AppConfig = loadAppConfig();
export const config: AppConfig = appConfig;
export const environment: AppConfig = appConfig;

export default appConfig;