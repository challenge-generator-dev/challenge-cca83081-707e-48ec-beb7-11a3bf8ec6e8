import {
  DynamoDBClient,
  type DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

import type { AppConfig } from './environment';

export function createDynamoDBDocumentClient(config: AppConfig): DynamoDBDocumentClient {
  const clientConfiguration: DynamoDBClientConfig = {
    region: config.awsRegion,
    ...(config.dynamodbEndpoint !== undefined
      ? { endpoint: config.dynamodbEndpoint }
      : {}),
  };

  const lowLevelClient = new DynamoDBClient(clientConfiguration);

  return DynamoDBDocumentClient.from(lowLevelClient, {
    marshallOptions: {
      removeUndefinedValues: true,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

export const buildDynamoDBDocumentClient = createDynamoDBDocumentClient;
export const createDynamoDbDocumentClient = createDynamoDBDocumentClient;
export const createDocumentClient = createDynamoDBDocumentClient;
export const buildDocumentClient = createDynamoDBDocumentClient;

export default createDynamoDBDocumentClient;