# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/domain/services/product-input-validator.ts` — La pieza p2 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/services/product-service.ts` — La pieza p3 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/dynamodb/dynamo-product-repository.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/domain/services/product-error-translator.ts` — La pieza p5 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `app` | (raiz) | practice, chapter | server | Node | Express, DynamoDB, Jest |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `npm install --no-audit --no-fund && npm run build` — componente `app` (practice, chapter).

### Contratos entre componentes

- `app` expone http (api: http://localhost:3000/api):
  - `POST /api/products`
  - `GET /api/products`
  - `GET /api/products/:id`
  - `PUT /api/products/:id`
  - `DELETE /api/products/:id`

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `src/server.ts` — `Response.status`: Se invoca `status` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest (corrida e2e c2-1)

### Misión / candidato
Persistir y consultar productos

### Reto
- Tema: CRUD de productos con Express y DynamoDB
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de CRUD de productos en DynamoDB con Express
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y creación de la API — objetivo: Establecer el entorno de desarrollo y crear la estructura básica de la API REST. — entregable (NO resolver): Proyecto configurado con Express y DynamoDB, y rutas básicas para CRUD de productos.
- Fase 2: Implementación de operaciones CRUD — objetivo: Implementar las operaciones CRUD (Crear, Leer, Actualizar, Eliminar) para productos en DynamoDB. — entregable (NO resolver): Operaciones CRUD funcionales para productos en DynamoDB con validaciones aplicadas.
- Fase 3: Pruebas unitarias con Jest — objetivo: Escribir pruebas unitarias para las operaciones CRUD utilizando Jest. — entregable (NO resolver): Pruebas unitarias completas para las operaciones CRUD de productos.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1190.0",
    "@aws-sdk/lib-dynamodb": "3.1190.0",
    "dotenv": "18.0.10",
    "express": "4.22.3"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/config/environment.ts ===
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

// === ARCHIVO: src/config/dynamodb-client.ts ===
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

// === ARCHIVO: src/domain/models/product.ts ===
export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  category?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductItem extends Product {
  normalizedName: string;
  entityType?: typeof PRODUCT_ENTITY_TYPE;
}

export interface CreateProductRequest {
  name: string;
  description?: string;
  price: number;
  stock: number;
  category?: string;
}

export interface UpdateProductRequest {
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
  category?: string;
}

export type CreateProductInput = CreateProductRequest;
export type UpdateProductInput = UpdateProductRequest;
export type CreateProductDTO = CreateProductRequest;
export type UpdateProductDTO = UpdateProductRequest;

export interface ProductList {
  items: Product[];
}

export interface ValidationFieldError {
  field: string;
  message: string;
}

export const PRODUCT_ENTITY_TYPE = 'PRODUCT' as const;

export function normalizeProductName(name: string): string {
  return name.trim().toLowerCase();
}

export function toProductItem(product: Product): ProductItem {
  return {
    ...product,
    entityType: PRODUCT_ENTITY_TYPE,
    normalizedName: normalizeProductName(product.name),
  };
}

export function toProduct(item: ProductItem): Product {
  return {
    id: item.id,
    name: item.name,
    ...(item.description !== undefined ? { description: item.description } : {}),
    price: item.price,
    stock: item.stock,
    ...(item.category !== undefined ? { category: item.category } : {}),
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

export const normalizeName = normalizeProductName;
export const mapProductItemToProduct = toProduct;
export const mapProductToProductItem = toProductItem;

// === ARCHIVO: src/domain/models/persistence-operation-context.ts ===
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

// === ARCHIVO: src/domain/errors/product-errors.ts ===
import type { ValidationFieldError } from '../models/product';
import type { PersistenceOperationContext } from '../models/persistence-operation-context';

export type { ValidationFieldError } from '../models/product';

export type ProductErrorCode =
  | 'VALIDATION_ERROR'
  | 'PRODUCT_NOT_FOUND'
  | 'DUPLICATE_PRODUCT'
  | 'PERSISTENCE_UNAVAILABLE'
  | 'PERSISTENCE_FAILURE'
  | 'UNKNOWN_ERROR';

export interface ProductErrorOptions {
  readonly cause?: unknown;
  readonly details?: readonly ValidationFieldError[];
}

export class ProductError extends Error {
  readonly code: ProductErrorCode;
  readonly statusCode: number;
  readonly status: number;
  readonly retryable: boolean;
  readonly details: readonly ValidationFieldError[];

  constructor(
    message: string,
    code: ProductErrorCode,
    statusCode = 500,
    retryable = false,
    options: ProductErrorOptions = {},
  ) {
    super(
      message,
      options.cause === undefined ? undefined : { cause: options.cause },
    );
    this.name = new.target.name;
    this.code = code;
    this.statusCode = statusCode;
    this.status = statusCode;
    this.retryable = retryable;
    this.details = options.details === undefined ? [] : [...options.details];
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ProductValidationError extends ProductError {
  readonly errors: readonly ValidationFieldError[];
  readonly fields: readonly ValidationFieldError[];

  constructor(
    detailsOrMessage: readonly ValidationFieldError[] | string = [],
    messageOrDetails?: string | readonly ValidationFieldError[],
  ) {
    let details: readonly ValidationFieldError[] = [];
    let message = 'La solicitud contiene campos invalidos.';

    if (typeof detailsOrMessage === 'string') {
      message = detailsOrMessage;
      if (Array.isArray(messageOrDetails)) {
        details = messageOrDetails;
      }
    } else {
      details = detailsOrMessage;
      if (typeof messageOrDetails === 'string') {
        message = messageOrDetails;
      }
    }

    super(message, 'VALIDATION_ERROR', 400, false, { details });
    this.errors = this.details;
    this.fields = this.details;
  }
}

export class ProductNotFoundError extends ProductError {
  readonly productId: string;

  constructor(productId: string, message?: string) {
    super(
      message ?? `No existe un producto con id "${productId}".`,
      'PRODUCT_NOT_FOUND',
      404,
      false,
    );
    this.productId = productId;
  }
}

export class DuplicateProductError extends ProductError {
  readonly productName: string;

  constructor(productName: string, message?: string) {
    super(
      message ?? `Ya existe un producto con el nombre "${productName}".`,
      'DUPLICATE_PRODUCT',
      409,
      false,
    );
    this.productName = productName;
  }
}

export class PersistenceError extends ProductError {
  readonly context?: PersistenceOperationContext;

  constructor(
    message: string,
    code: ProductErrorCode,
    statusCode: number,
    retryable: boolean,
    context?: PersistenceOperationContext,
    cause?: unknown,
  ) {
    super(message, code, statusCode, retryable, { cause });
    this.context = context;
  }
}

interface NormalizedPersistenceFailure {
  readonly message: string;
  readonly context?: PersistenceOperationContext;
  readonly cause?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isPersistenceOperationContext(
  value: unknown,
): value is PersistenceOperationContext {
  return isRecord(value) && typeof value.operation === 'string';
}

function isErrorOptions(value: unknown): value is { cause?: unknown } {
  return isRecord(value) && 'cause' in value;
}

function normalizePersistenceFailureArguments(
  defaultMessage: string,
  first?: unknown,
  second?: unknown,
  third?: unknown,
): NormalizedPersistenceFailure {
  let message = defaultMessage;
  let context: PersistenceOperationContext | undefined;
  let cause: unknown = third;

  if (typeof first === 'string') {
    message = first;
  } else if (isPersistenceOperationContext(first)) {
    context = first;
  } else if (isErrorOptions(first)) {
    cause = first.cause;
  } else if (first !== undefined && second === undefined && third === undefined) {
    cause = first;
  }

  if (typeof second === 'string') {
    message = second;
  } else if (isPersistenceOperationContext(second)) {
    context = second;
  } else if (isErrorOptions(second)) {
    cause = second.cause;
  } else if (second !== undefined) {
    cause = second;
  }

  if (isErrorOptions(third)) {
    cause = third.cause;
  }

  return { message, context, cause };
}

export class PersistenceUnavailableError extends PersistenceError {
  constructor(first?: unknown, second?: unknown, third?: unknown) {
    const failure = normalizePersistenceFailureArguments(
      'El almacenamiento de productos no esta disponible temporalmente.',
      first,
      second,
      third,
    );
    super(
      failure.message,
      'PERSISTENCE_UNAVAILABLE',
      503,
      true,
      failure.context,
      failure.cause,
    );
  }
}

export class UnknownPersistenceError extends PersistenceError {
  constructor(first?: unknown, second?: unknown, third?: unknown) {
    const failure = normalizePersistenceFailureArguments(
      'La operacion de persistencia del producto fallo de forma inesperada.',
      first,
      second,
      third,
    );
    super(
      failure.message,
      'PERSISTENCE_FAILURE',
      500,
      false,
      failure.context,
      failure.cause,
    );
  }
}

export {
  ProductValidationError as ValidationError,
  ProductValidationError as InvalidProductError,
  ProductNotFoundError as NotFoundError,
  ProductNotFoundError as ProductDoesNotExistError,
  DuplicateProductError as ProductAlreadyExistsError,
  DuplicateProductError as DuplicateProductNameError,
  PersistenceUnavailableError as RetryablePersistenceError,
  PersistenceUnavailableError as PersistenceUnavailableException,
  UnknownPersistenceError as PersistenceFailureError,
  UnknownPersistenceError as PersistentOperationError,
};

// === ARCHIVO: src/domain/ports/product-repository.ts ===
import type { Product } from '../models/product';

export interface ProductRepository {
  create(product: Product): Promise<Product | void>;
  findById(id: string): Promise<Product | null | undefined>;
  findAll(): Promise<Product[]>;
  update(product: Product): Promise<Product | void>;
  delete(id: string): Promise<void | boolean>;
  findByNormalizedName(
    normalizedName: string,
  ): Promise<Product | null | undefined>;
}

export interface ProductRepositoryPort extends ProductRepository {}

export const PRODUCT_REPOSITORY = Symbol('ProductRepository');
export const PRODUCT_REPOSITORY_TOKEN = PRODUCT_REPOSITORY;

// === ARCHIVO: src/domain/services/product-input-validator.ts ===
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

// === ARCHIVO: src/application/services/product-service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Clock } from '../ports/clock';
import { IdGenerator } from '../ports/id-generator';
import { DuplicateProductError, ProductNotFoundError } from '../../domain/errors/product-errors';
import {
  CreateProductInput,
  Product,
  UpdateProductInput,
  normalizeProductName,
} from '../../domain/models/product';
import { ProductRepository } from '../../domain/ports/product-repository';

/**
 * Servicio de aplicacion que orquesta el ciclo de vida de los productos.
 * La persistencia se delega siempre en ProductRepository para que las
 * invariantes de negocio no dependan de DynamoDB ni de Express.
 */
export class ProductService {
  constructor(
    private readonly repository: ProductRepository,
    private readonly ids: IdGenerator,
    private readonly clock: Clock,
  ) {}

  async create(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async getById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getById');
  }

  async update(id: string, input: UpdateProductInput): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async remove(id: string): Promise<void> {
    throw new Error('TODO(reto): remove');
  }
}

function nextIdentifier(ids: IdGenerator): string {
  throw new Error('TODO(reto): nextIdentifier');
}

function readInstant(clock: Clock): string {
  throw new Error('TODO(reto): readInstant');
}

// === ARCHIVO: src/infrastructure/persistence/dynamodb/dynamo-product-repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';
import type { PersistenceOperationContext } from '../../../domain/models/persistence-operation-context';
import {
  Product,
  ProductItem,
  UpdateProductInput,
  normalizeProductName,
} from '../../../domain/models/product';
import type { PersistenceErrorTranslator } from '../../../domain/ports/persistence-error-translator';
import type { ProductRepository } from '../../../domain/ports/product-repository';

const CREATE_CONDITION = 'attribute_not_exists(id)';
const EXISTS_CONDITION = 'attribute_exists(id)';

interface UpdateExpressionParts {
  readonly updateExpression: string;
  readonly names: Record<string, string>;
  readonly values: Record<string, unknown>;
}

/**
 * Adaptador de salida que implementa el repositorio de productos sobre la
 * tabla DynamoDB configurada. La clave del item es el id del producto y la
 * unicidad funcional se apoya en el nombre normalizado.
 */
export class DynamoProductRepository implements ProductRepository {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
    private readonly errors: PersistenceErrorTranslator,
  ) {}

  async create(product: Product): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async getById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): getById');
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async findByNormalizedName(normalizedName: string): Promise<Product | null> {
    throw new Error('TODO(reto): findByNormalizedName');
  }

  async update(
    idOrProduct: string | Product,
    changes: UpdateProductInput = {},
    updatedAt?: string,
  ): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  private toItem(product: Product): ProductItem {
    throw new Error('TODO(reto): toItem');
  }

  private toProduct(item: Record<string, unknown>): Product {
    throw new Error('TODO(reto): toProduct');
  }

  private fail(error: unknown, context: PersistenceOperationContext): never {
    throw new Error('TODO(reto): fail');
  }
}

function buildUpdateExpression(
  changes: UpdateProductInput,
  updatedAt: string,
): UpdateExpressionParts {
  throw new Error('TODO(reto): buildUpdateExpression');
}

function buildFallbackProduct(
  id: string,
  changes: UpdateProductInput,
  updatedAt: string,
): Product {
  throw new Error('TODO(reto): buildFallbackProduct');
}

function translateFailure(
  translator: PersistenceErrorTranslator,
  error: unknown,
  context: PersistenceOperationContext,
): unknown {
  throw new Error('TODO(reto): translateFailure');
}

function isStoredProduct(value: unknown): value is Record<string, unknown> {
  throw new Error('TODO(reto): isStoredProduct');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  throw new Error('TODO(reto): isRecord');
}

function readString(value: unknown): string | undefined {
  throw new Error('TODO(reto): readString');
}

function readNumber(value: unknown): number | undefined {
  throw new Error('TODO(reto): readNumber');
}

// === ARCHIVO: src/domain/services/product-error-translator.ts ===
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

// === ARCHIVO: src/acceptance/f1.test.ts ===
import { ProductValidationError } from '../domain/errors/product-errors';
import { ProductInputValidator } from '../domain/services/product-input-validator';

describe('ProductInputValidator', () => {
  const validator = new ProductInputValidator();

  function captureValidationError(action: () => unknown): ProductValidationError {
    try {
      action();
    } catch (error) {
      expect(error).toBeInstanceOf(ProductValidationError);
      return error as ProductValidationError;
    }

    throw new Error('Se esperaba un ProductValidationError.');
  }

  it('validCreateIsNormalized', () => {
    const result = validator.validateCreate({
      name: '  Teclado mecánico  ',
      description: '  Teclado para desarrollo  ',
      price: 25.5,
      stock: 4,
      category: '  Periféricos  ',
    });

    expect(result).toEqual({
      name: 'Teclado mecánico',
      description: 'Teclado para desarrollo',
      price: 25.5,
      stock: 4,
      category: 'Periféricos',
    });
  });

  it('invalidCreateReportsFields', () => {
    const error = captureValidationError(() =>
      validator.validateCreate({
        price: -10,
        stock: 1.5,
      }),
    );

    const fields = error.details.map((detail) => detail.field);

    expect(fields).toEqual(
      expect.arrayContaining(['name', 'price', 'stock']),
    );
  });

  it('partialUpdateIsValid', () => {
    const result = validator.validateUpdate({ price: 30 });

    expect(result).toEqual({ price: 30 });
  });

  it('emptyUpdateIsRejected', () => {
    const error = captureValidationError(() =>
      validator.validateUpdate({}),
    );

    const messages = error.details
      .map((detail) => detail.message)
      .join(' ');

    expect(messages).toMatch(/al menos un campo modificable/i);
  });
});

// === ARCHIVO: src/acceptance/f2.test.ts ===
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

// === ARCHIVO: src/acceptance/f3.test.ts ===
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

// === ARCHIVO: src/domain/ports/persistence-error-translator.ts ===
import type { PersistenceOperationContext } from '../models/persistence-operation-context';

/**
 * Puerto de salida del dominio para traducir fallos de persistencia.
 *
 * El nucleo de dominio no conoce las clases de error de DynamoDB, de Express ni
 * de ningun SDK de infraestructura. Cuando el adaptador de persistencia captura
 * un fallo, se lo entrega a este contrato junto con el contexto de la operacion
 * que estaba ejecutando y recibe a cambio un error de dominio ya clasificado.
 *
 * Reglas del contrato:
 * - La implementacion nunca lanza: siempre devuelve un `Error` de dominio.
 * - El error original se conserva como `cause` para trazabilidad.
 * - El contexto permite distinguir el significado de una misma condicion segun
 *   la operacion: una escritura condicional fallida representa duplicidad en
 *   create, pero inexistencia en update o delete.
 * - La clasificacion se basa en el nombre y los metadatos del error, nunca en
 *   `instanceof` contra clases del cliente de infraestructura.
 */
export interface PersistenceErrorTranslator {
  translate(error: unknown, context: PersistenceOperationContext): Error;
}

/** Alias semantico para consumidores que nombran los puertos con sufijo Port. */
export interface PersistenceErrorTranslatorPort extends PersistenceErrorTranslator {}

/** Token de inyeccion para registrar el traductor en el contenedor de dependencias. */
export const PERSISTENCE_ERROR_TRANSLATOR = Symbol('PersistenceErrorTranslator');

/** Alias del token para mantener simetria con los demas puertos del dominio. */
export const PERSISTENCE_ERROR_TRANSLATOR_TOKEN = PERSISTENCE_ERROR_TRANSLATOR;

// === ARCHIVO: src/application/ports/product-use-cases.ts ===
import type {
  CreateProductInput,
  Product,
  UpdateProductInput,
} from '../../domain/models/product';

/**
 * Puerto de entrada de la capa de aplicacion.
 *
 * Define las operaciones que el adaptador HTTP puede invocar sin conocer
 * detalles de Express, DynamoDB ni de los proveedores de identidad o tiempo.
 * Las implementaciones coordinan el repositorio y preservan las invariantes
 * del dominio; las entradas HTTP deben validarse antes de llegar aqui.
 */
export interface ProductUseCases {
  /** Crea un producto y devuelve la representacion persistida. */
  create(input: CreateProductInput): Promise<Product>;

  /** Obtiene todos los productos visibles para la tienda. */
  list(): Promise<Product[]>;

  /** Obtiene un producto por su identificador o rechaza si no existe. */
  getById(id: string): Promise<Product>;

  /** Aplica los cambios permitidos y devuelve el producto actualizado. */
  update(id: string, input: UpdateProductInput): Promise<Product>;

  /** Elimina un producto existente sin devolver contenido. */
  remove(id: string): Promise<void>;
}

/** Alias semantico para los adaptadores que nombran el puerto por su direccion. */
export type ProductUseCasePort = ProductUseCases;

/** Token de inyeccion para enlazar el puerto con su implementacion. */
export const PRODUCT_USE_CASES = Symbol('ProductUseCases');

// === ARCHIVO: src/application/ports/product-validation.ts ===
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

// === ARCHIVO: src/application/ports/id-generator.ts ===
/**
 * Puerto de salida que abstrae la generacion de identidades.
 * Permite sustituir el generador real por uno determinista en las pruebas.
 */
export interface IdGenerator {
  /** Devuelve un identificador unico para un nuevo producto. */
  next(): string;
}

export type IdGeneratorPort = IdGenerator;

// === ARCHIVO: src/application/ports/clock.ts ===
/**
 * Puerto de salida que abstrae el reloj del sistema.
 * La aplicacion obtiene de aqui los instantes usados en las marcas de tiempo.
 */
export interface Clock {
  /** Devuelve el instante actual. */
  now(): Date;
}

export type ClockPort = Clock;

// === ARCHIVO: src/infrastructure/providers/uuid-id-generator.ts ===
import { randomUUID } from 'node:crypto';

import type { IdGenerator } from '../../application/ports/id-generator';

const UUID_V4_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type IdentifierFactory = () => string;

/**
 * Adaptador de identidad basado en el generador criptográfico de Node.js.
 * La fábrica opcional permite sustituir el origen en pruebas sin acoplar el
 * dominio a una librería externa; en producción siempre se usa randomUUID.
 */
export class UuidIdGenerator implements IdGenerator {
  private readonly factory: IdentifierFactory;

  constructor(factory: IdentifierFactory = randomUUID) {
    if (typeof factory !== 'function') {
      throw new TypeError('La fábrica de identificadores debe ser una función.');
    }

    this.factory = factory;
  }

  generate(): string {
    const identifier: unknown = this.factory();

    if (
      typeof identifier !== 'string' ||
      !UUID_V4_PATTERN.test(identifier)
    ) {
      throw new Error(
        'El generador de identidad produjo un UUID v4 inválido.',
      );
    }

    return identifier;
  }

  next(): string {
    return this.generate();
  }

  nextId(): string {
    return this.generate();
  }

  nextIdentifier(): string {
    return this.generate();
  }

  generateId(): string {
    return this.generate();
  }

  createId(): string {
    return this.generate();
  }

  newId(): string {
    return this.generate();
  }
}

export { UuidIdGenerator as UUIDIdGenerator };
export default UuidIdGenerator;

// === ARCHIVO: src/infrastructure/providers/system-clock.ts ===
import type { Clock } from '../../application/ports/clock';

const ISO_INSTANT_PATTERN =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

type ClockSource = () => Date;

/**
 * Reloj de infraestructura que entrega instantes UTC en ISO 8601.
 * Centralizar la lectura del tiempo evita diferencias de formato entre la
 * creación y la actualización de un producto.
 */
export class SystemClock implements Clock {
  private readonly source: ClockSource;

  constructor(source: ClockSource = () => new Date()) {
    if (typeof source !== 'function') {
      throw new TypeError('La fuente del reloj debe ser una función.');
    }

    this.source = source;
  }

  now(): string {
    return this.readCurrentInstant();
  }

  nowIso(): string {
    return this.readCurrentInstant();
  }

  nowISO(): string {
    return this.readCurrentInstant();
  }

  nowIsoString(): string {
    return this.readCurrentInstant();
  }

  currentIso(): string {
    return this.readCurrentInstant();
  }

  nowUtc(): string {
    return this.readCurrentInstant();
  }

  toISOString(): string {
    return this.readCurrentInstant();
  }

  private readCurrentInstant(): string {
    const instant = this.source();

    if (
      !(instant instanceof Date) ||
      !Number.isFinite(instant.getTime())
    ) {
      throw new Error('La fuente del reloj produjo una fecha inválida.');
    }

    const value = instant.toISOString();

    if (!ISO_INSTANT_PATTERN.test(value)) {
      throw new Error('No fue posible serializar el instante en UTC.');
    }

    return value;
  }
}

export { SystemClock as SystemClockAdapter };
export default SystemClock;

// === ARCHIVO: src/interfaces/http/product-api.ts ===
import { Router } from 'express';
import type { Request, RequestHandler, Response } from 'express';

import type { ProductUseCases } from '../../application/ports/product-use-cases';
import type { ProductValidation } from '../../application/ports/product-validation';
import {
  DuplicateProductError,
  PersistenceUnavailableError,
  ProductError,
  ProductNotFoundError,
  ProductValidationError,
} from '../../domain/errors/product-errors';
import type {
  CreateProductRequest,
  Product,
  ProductList,
  UpdateProductRequest,
  ValidationFieldError,
} from '../../domain/models/product';

export type EmptyResponse = Record<string, never>;

export interface ProductApiErrorResponse {
  readonly error: string;
  readonly code: string;
  readonly message: string;
  readonly details: ValidationFieldError[];
  readonly errors: ValidationFieldError[];
  readonly retryable: boolean;
}

interface NormalizedApiError {
  readonly statusCode: number;
  readonly code: string;
  readonly message: string;
  readonly details: ValidationFieldError[];
  readonly retryable: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidationFieldError(value: unknown): value is ValidationFieldError {
  return (
    isRecord(value) &&
    typeof value.field === 'string' &&
    typeof value.message === 'string'
  );
}

function toHttpErrorStatus(value: unknown): number | undefined {
  if (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 400 &&
    value <= 599
  ) {
    return value;
  }
  return undefined;
}

/**
 * Adaptador HTTP del CRUD. Valida la frontera, delega en los casos de uso
 * y normaliza las respuestas y los errores.
 */
export class ProductApi {
  public readonly router: Router;
  private readonly useCases: ProductUseCases;
  private readonly validation: ProductValidation;

  constructor(useCases: ProductUseCases, validation: ProductValidation) {
    this.useCases = useCases;
    this.validation = validation;
    this.router = Router();
    this.registerRoutes();
  }

  public get routes(): Router {
    return this.router;
  }

  public getRouter(): Router {
    return this.router;
  }

  public createRouter(): Router {
    return this.router;
  }

  public async createProduct(
    request: Request,
    response: Response,
  ): Promise<void> {
    const input = this.validation.validateCreate(request.body);
    const product = await this.useCases.create(input);
    this.sendJson(response, 201, this.toProductResponse(product));
  }

  public async listProducts(
    _request: Request,
    response: Response,
  ): Promise<void> {
    const products = await this.useCases.list();
    this.sendJson(response, 200, this.toProductListResponse(products));
  }

  public async getProductById(
    request: Request,
    response: Response,
  ): Promise<void> {
    const productId = this.readProductId(request);
    const product = await this.useCases.getById(productId);
    this.sendJson(response, 200, this.toProductResponse(product));
  }

  public async updateProduct(
    request: Request,
    response: Response,
  ): Promise<void> {
    const productId = this.readProductId(request);
    const input = this.validation.validateUpdate(request.body);
    const product = await this.useCases.update(productId, input);
    this.sendJson(response, 200, this.toProductResponse(product));
  }

  public async deleteProduct(
    request: Request,
    response: Response,
  ): Promise<void> {
    const productId = this.readProductId(request);
    await this.useCases.remove(productId);
    this.sendNoContent(response);
  }

  public handleError(error: unknown, response: Response): void {
    const normalized = this.normalizeError(error);
    const details = [...normalized.details];
    const body: ProductApiErrorResponse = {
      error: normalized.code,
      code: normalized.code,
      message: normalized.message,
      details,
      errors: [...details],
      retryable: normalized.retryable,
    };

    this.sendJson(response, normalized.statusCode, body);
  }

  private registerRoutes(): void {
    this.router.post('/', this.wrapHandler(this.createProduct.bind(this)));
    this.router.get('/', this.wrapHandler(this.listProducts.bind(this)));
    this.router.get('/:id', this.wrapHandler(this.getProductById.bind(this)));
    this.router.put('/:id', this.wrapHandler(this.updateProduct.bind(this)));
    this.router.delete('/:id', this.wrapHandler(this.deleteProduct.bind(this)));
  }

  private wrapHandler(
    action: (request: Request, response: Response) => Promise<void>,
  ): RequestHandler {
    return (request, response) => {
      action(request, response).catch((error: unknown) => {
        this.handleError(error, response);
      });
    };
  }

  private readProductId(request: Request): string {
    const rawId: unknown = request.params.id;

    if (typeof rawId !== 'string' || rawId.trim() === '') {
      throw new ProductValidationError([
        {
          field: 'id',
          message: 'El identificador del producto es obligatorio',
        },
      ]);
    }

    return rawId.trim();
  }

  private toProductListResponse(result: Product[] | ProductList): ProductList {
    const items = Array.isArray(result) ? result : result.items;
    return {
      items: items.map((product) => this.toProductResponse(product)),
    };
  }

  private toProductResponse(product: Product): Product {
    const response: Product = {
      id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };

    if (product.description !== undefined) {
      response.description = product.description;
    }
    if (product.category !== undefined) {
      response.category = product.category;
    }

    return response;
  }

  private normalizeError(error: unknown): NormalizedApiError {
    const productError = this.asProductError(error);
    const statusCode = this.resolveStatusCode(error, productError);
    const code = this.resolveCode(error, productError, statusCode);
    const message = this.resolveMessage(error, productError, statusCode);
    const details = this.resolveDetails(error, productError);

    return {
      statusCode,
      code,
      message,
      details,
      retryable: productError?.retryable === true || statusCode === 503,
    };
  }

  private resolveStatusCode(
    error: unknown,
    productError: ProductError | undefined,
  ): number {
    if (error instanceof ProductValidationError) {
      return 400;
    }
    if (error instanceof ProductNotFoundError) {
      return 404;
    }
    if (error instanceof DuplicateProductError) {
      return 409;
    }
    if (error instanceof PersistenceUnavailableError) {
      return 503;
    }
    if (productError?.retryable === true) {
      return 503;
    }

    const domainStatus =
      toHttpErrorStatus(productError?.statusCode) ??
      toHttpErrorStatus(productError?.status);
    if (domainStatus !== undefined) {
      return domainStatus;
    }

    const rawStatus = this.readNumericStatus(error);
    if (rawStatus !== undefined) {
      return rawStatus;
    }

    const rawCode = this.readRawCode(error).toUpperCase();
    if (
      rawCode.includes('VALIDATION') ||
      rawCode.includes('INVALID') ||
      rawCode.includes('BAD_REQUEST')
    ) {
      return 400;
    }
    if (rawCode.includes('NOT_FOUND') || rawCode.includes('NOTFOUND')) {
      return 404;
    }
    if (
      rawCode.includes('DUPLICATE') ||
      rawCode.includes('ALREADY_EXISTS') ||
      rawCode.includes('CONDITIONALCHECKFAILED')
    ) {
      return 409;
    }
    if (
      rawCode.includes('THROTTL') ||
      rawCode.includes('PROVISIONED') ||
      rawCode.includes('REQUESTLIMIT') ||
      rawCode.includes('UNAVAILABLE') ||
      rawCode.includes('TIMEOUT')
    ) {
      return 503;
    }

    return 500;
  }

  private resolveCode(
    error: unknown,
    productError: ProductError | undefined,
    statusCode: number,
  ): string {
    if (
      productError !== undefined &&
      typeof productError.code === 'string' &&
      productError.code.trim() !== ''
    ) {
      return productError.code;
    }

    switch (statusCode) {
      case 400:
        return 'VALIDATION_ERROR';
      case 404:
        return 'PRODUCT_NOT_FOUND';
      case 409:
        return 'DUPLICATE_PRODUCT';
      case 503:
        return 'PERSISTENCE_UNAVAILABLE';
      default: {
        const rawCode = this.readRawCode(error).trim();
        return rawCode === '' ? 'INTERNAL_ERROR' : rawCode;
      }
    }
  }

  private resolveMessage(
    error: unknown,
    productError: ProductError | undefined,
    statusCode: number,
  ): string {
    if (
      productError !== undefined &&
      typeof productError.message === 'string' &&
      productError.message.trim() !== ''
    ) {
      return productError.message;
    }

    if (
      statusCode < 500 &&
      error instanceof Error &&
      typeof error.message === 'string' &&
      error.message.trim() !== ''
    ) {
      return error.message;
    }

    switch (statusCode) {
      case 400:
        return 'La solicitud contiene datos invalidos';
      case 404:
        return 'El producto solicitado no existe';
      case 409:
        return 'Ya existe un producto que entra en conflicto con la solicitud';
      case 503:
        return 'El almacenamiento no esta disponible temporalmente';
      default:
        return 'Ocurrio un error interno al procesar la solicitud';
    }
  }

  private resolveDetails(
    error: unknown,
    productError: ProductError | undefined,
  ): ValidationFieldError[] {
    if (
      productError !== undefined &&
      Array.isArray(productError.details) &&
      productError.details.length > 0
    ) {
      return productError.details.filter(isValidationFieldError);
    }

    if (!isRecord(error)) {
      return [];
    }

    const candidates: unknown[] = [error.details, error.errors];
    for (const candidate of candidates) {
      if (Array.isArray(candidate)) {
        return candidate.filter(isValidationFieldError);
      }
    }

    return [];
  }

  private asProductError(error: unknown): ProductError | undefined {
    return error instanceof ProductError ? error : undefined;
  }

  private readRawCode(error: unknown): string {
    if (
      error instanceof Error &&
      typeof error.name === 'string' &&
      error.name !== 'Error'
    ) {
      return error.name;
    }

    if (!isRecord(error)) {
      return '';
    }

    const candidate = error.code ?? error.name ?? error.__type;
    return typeof candidate === 'string' ? candidate : '';
  }

  private readNumericStatus(error: unknown): number | undefined {
    if (!isRecord(error)) {
      return undefined;
    }

    const directStatus =
      toHttpErrorStatus(error.statusCode) ?? toHttpErrorStatus(error.status);
    if (directStatus !== undefined) {
      return directStatus;
    }

    const metadata = error.$metadata;
    if (isRecord(metadata)) {
      return toHttpErrorStatus(metadata.httpStatusCode);
    }

    return undefined;
  }

  private sendJson(
    response: Response,
    statusCode: number,
    payload: unknown,
  ): void {
    response.statusCode = statusCode;
    response.json(payload);
  }

  private sendNoContent(response: Response): void {
    response.statusCode = 204;
    response.json({});
  }
}

export function createProductApi(
  useCases: ProductUseCases,
  validation: ProductValidation,
): ProductApi {
  return new ProductApi(useCases, validation);
}

export function createProductApiRouter(
  useCases: ProductUseCases,
  validation: ProductValidation,
): Router {
  return new ProductApi(useCases, validation).router;
}

export default ProductApi;

// === ARCHIVO: src/testing/in-memory-product-repository.ts ===
import {
  ProductAlreadyExistsError,
  ProductNotFoundError,
} from '../domain/errors/product-errors';
import {
  Product,
  normalizeProductName,
} from '../domain/models/product';
import { ProductRepository } from '../domain/ports/product-repository';

/**
 * Doble de persistencia para las pruebas: reproduce las garantias que el
 * servicio espera de DynamoDB (unicidad funcional y escrituras condicionales)
 * sin red, credenciales ni estado compartido entre casos.
 */
export class InMemoryProductRepository implements ProductRepository {
  private readonly productsById = new Map<string, Product>();

  constructor(seed: readonly Product[] = []) {
    for (const product of seed) {
      this.productsById.set(product.id, this.copy(product));
    }
  }

  async create(product: Product): Promise<Product> {
    this.assertAvailableName(product.name, product.id);
    const stored = this.copy(product);
    this.productsById.set(stored.id, stored);
    return this.copy(stored);
  }

  async findById(id: string): Promise<Product | null> {
    const stored = this.productsById.get(id);
    return stored ? this.copy(stored) : null;
  }

  async findAll(): Promise<Product[]> {
    return Array.from(this.productsById.values(), (product) => this.copy(product));
  }

  async update(product: Product): Promise<Product> {
    const current = this.productsById.get(product.id);
    if (!current) {
      throw new ProductNotFoundError(product.id);
    }

    this.assertAvailableName(product.name, product.id);

    const stored: Product = {
      ...this.copy(product),
      createdAt: current.createdAt,
    };
    this.productsById.set(stored.id, stored);
    return this.copy(stored);
  }

  async delete(id: string): Promise<boolean> {
    if (!this.productsById.has(id)) {
      throw new ProductNotFoundError(id);
    }
    return this.productsById.delete(id);
  }

  async findByNormalizedName(normalizedName: string): Promise<Product | null> {
    const owner = this.findOwnerOf(normalizeProductName(normalizedName));
    return owner ? this.copy(owner) : null;
  }

  clear(): void {
    this.productsById.clear();
  }

  get size(): number {
    return this.productsById.size;
  }

  private assertAvailableName(name: string, productId: string): void {
    if (this.productsById.has(productId)) {
      throw new ProductAlreadyExistsError(name);
    }

    const owner = this.findOwnerOf(normalizeProductName(name));
    if (owner && owner.id !== productId) {
      throw new ProductAlreadyExistsError(name);
    }
  }

  private findOwnerOf(normalizedName: string): Product | undefined {
    for (const product of this.productsById.values()) {
      if (normalizeProductName(product.name) === normalizedName) {
        return product;
      }
    }
    return undefined;
  }

  private copy(product: Product): Product {
    return { ...product };
  }
}

export default InMemoryProductRepository;

// === ARCHIVO: src/main.ts ===
import { startHttpServer, type RunningHttpServer } from './server';

// El arranque solo abre el puerto HTTP: las dependencias externas (DynamoDB, red,
// credenciales) se resuelven al primer uso para que la API quede disponible aunque
// la infraestructura local todavia se este levantando.
const SHUTDOWN_TIMEOUT_MS = 10_000;

async function bootstrap(): Promise<void> {
  const running = await startHttpServer();
  logStartup(running);
  registerShutdownHandlers(running);
}

function logStartup(running: RunningHttpServer): void {
  console.log(`[server] product API listening on port ${running.port}`);
  console.log(`[server] health check: http://localhost:${running.port}/health`);
  console.log(`[server] products endpoint: http://localhost:${running.port}/api/products`);
}

function registerShutdownHandlers(running: RunningHttpServer): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }
    shuttingDown = true;
    console.log(`[server] received ${signal}, closing HTTP server`);

    // Cierre forzado solo si el servidor no logra drenar conexiones a tiempo;
    // unref evita que el temporizador mantenga vivo el proceso por si mismo.
    const forcedExit = setTimeout(() => {
      console.error('[server] graceful shutdown timed out, forcing exit');
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);
    forcedExit.unref();

    running
      .close()
      .then(() => {
        console.log('[server] HTTP server closed');
        process.exitCode = 0;
      })
      .catch((error: unknown) => {
        console.error('[server] error while closing the HTTP server', error);
        process.exitCode = 1;
      })
      .finally(() => {
        clearTimeout(forcedExit);
      });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

// Node 22 termina el proceso ante rechazos no manejados; se registran para dejar
// evidencia sin convertir un fallo puntual de una promesa en una caida silenciosa.
process.on('unhandledRejection', (reason: unknown) => {
  console.error('[server] unhandled promise rejection', reason);
});

void bootstrap().catch((error: unknown) => {
  console.error('[server] failed to bootstrap the application', error);
  process.exitCode = 1;
});

// === ARCHIVO: src/app.ts ===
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

// === ARCHIVO: src/server.ts ===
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

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "app-items" "id"

```
