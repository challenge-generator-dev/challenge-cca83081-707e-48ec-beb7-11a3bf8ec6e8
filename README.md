# Implementación de CRUD de productos en DynamoDB con Express

El sistema de gestión de productos de una tienda en línea requiere la implementación de operaciones CRUD sobre una base de datos DynamoDB, expuestas a través de una API REST construida con Express. Los productos tienen atributos como nombre, precio, stock y categoría. La API debe manejar validaciones para evitar nombres duplicados y precios negativos. Además, se deben implementar pruebas unitarias con Jest para asegurar la funcionalidad de las operaciones CRUD.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | CRUD de productos con Express y DynamoDB |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build && docker compose config -q`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y creación de la API

**Objetivo:** Establecer el entorno de desarrollo y crear la estructura básica de la API REST.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Configura el proyecto con Express y DynamoDB.
- Define las rutas básicas para las operaciones CRUD de productos.

**Entregable:** Proyecto configurado con Express y DynamoDB, y rutas básicas para CRUD de productos.

<details>
<summary>Pistas de conocimiento</summary>

- Estructura de un proyecto Node.js con Express.
- Configuración de DynamoDB para uso local o en AWS.

</details>

### Fase 2: Implementación de operaciones CRUD

**Objetivo:** Implementar las operaciones CRUD (Crear, Leer, Actualizar, Eliminar) para productos en DynamoDB.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa la lógica para crear, leer, actualizar y eliminar productos en DynamoDB.
- Aplica validaciones para evitar nombres duplicados y precios negativos.

**Entregable:** Operaciones CRUD funcionales para productos en DynamoDB con validaciones aplicadas.

<details>
<summary>Pistas de conocimiento</summary>

- Uso de métodos DynamoDB para operaciones CRUD.
- Implementación de validaciones en Express.

</details>

### Fase 3: Pruebas unitarias con Jest

**Objetivo:** Escribir pruebas unitarias para las operaciones CRUD utilizando Jest.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa la suite Jest alrededor de p1, p2, p3 y p4, sustituyendo ProductUseCases, ProductValidation, ProductRepository, DynamoDBDocumentClient y PersistenceErrorTranslator por dobles cuando corresponda.
- Completa p5 ProductErrorTranslator para que las ramas de error de DynamoDB sean observables como errores de dominio estables y puedan comprobarse sin acoplar las pruebas a excepciones concretas del SDK.
- Cubre create, list, getById, update y remove, incluyendo respuestas HTTP 400, 404, 409 y 503, productos inexistentes, duplicados y fallos del colaborador; no abras un servidor ni uses una tabla real.
- Los casos de aceptación se materializan como pruebas Jest, pero no se agregan piezas de capa test ni se duplica la lógica productiva dentro de la suite.

**Entregable:** Pruebas unitarias completas para las operaciones CRUD de productos.

<details>
<summary>Pistas de conocimiento</summary>

- Escritura de pruebas unitarias con Jest.
- Cobertura de casos de éxito y error en pruebas.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y por qué son importantes en una API REST?
- **paraQueSirve**: ¿Para qué sirve DynamoDB en este contexto y cómo se integra con Express?
- **comoSeUsa**: ¿Cómo se implementan las validaciones en las operaciones CRUD para evitar errores comunes?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir durante las operaciones CRUD y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones de diseño implica la implementación de pruebas unitarias con Jest para las operaciones CRUD?

## Criterios de Evaluacion

- Configuración correcta del proyecto con Express y DynamoDB.
- Implementación funcional de las operaciones CRUD con validaciones.
- Cobertura completa de pruebas unitarias para las operaciones CRUD.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y creación de la API | Diseño de adaptadores HTTP con Express y traducción de errores de dominio | — | Express registra POST /products, GET /products, GET /products/:id, PATCH /products/:id y DELETE /products/:id, delegando la lógica en ProductUseCases y ProductValidation.; La configuración de puerto, tabla y endpoint se obtiene del entorno y permanece como composición no exclusiva; ProductApi no instancia ni importa el cliente de DynamoDB.; Las entradas inválidas producen HTTP 400 con detalles por campo y los errores de dominio conocidos se traducen a respuestas HTTP sin exponer detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de la API | Validación y normalización de entradas en el núcleo | `src/domain/services/product-input-validator.ts:ProductInputValidator` | Express registra POST /products, GET /products, GET /products/:id, PATCH /products/:id y DELETE /products/:id, delegando la lógica en ProductUseCases y ProductValidation.; La configuración de puerto, tabla y endpoint se obtiene del entorno y permanece como composición no exclusiva; ProductApi no instancia ni importa el cliente de DynamoDB.; Las entradas inválidas producen HTTP 400 con detalles por campo y los errores de dominio conocidos se traducen a respuestas HTTP sin exponer detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de operaciones CRUD | Orquestación de casos de uso CRUD e invariantes de aplicación | `src/application/services/product-service.ts:ProductService` | ProductService implementa crear, listar, consultar, actualizar y eliminar productos usando únicamente el puerto ProductRepository.; DynamoProductRepository persiste y consulta productos con escrituras condicionales para detectar duplicados y modificaciones o eliminaciones de productos inexistentes.; Los errores del cliente de DynamoDB se delegan al puerto PersistenceErrorTranslator y no se filtran excepciones del SDK hacia ProductService ni hacia Express. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de operaciones CRUD | Persistencia DynamoDB con mapeo de items y escrituras condicionales | `src/infrastructure/persistence/dynamodb/dynamo-product-repository.ts:DynamoProductRepository` | ProductService implementa crear, listar, consultar, actualizar y eliminar productos usando únicamente el puerto ProductRepository.; DynamoProductRepository persiste y consulta productos con escrituras condicionales para detectar duplicados y modificaciones o eliminaciones de productos inexistentes.; Los errores del cliente de DynamoDB se delegan al puerto PersistenceErrorTranslator y no se filtran excepciones del SDK hacia ProductService ni hacia Express. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Pruebas unitarias con Jest | Mapeo determinista de fallos de persistencia a errores de dominio | `src/domain/services/product-error-translator.ts:ProductErrorTranslator` | La suite Jest ejecuta los casos de aceptación de p1 a p5 sin red, sin servidor HTTP activo y sin una tabla DynamoDB real.; Las cinco operaciones CRUD tienen al menos una comprobación exitosa y las rutas de error verifican validación, inexistencia, duplicidad y falta de disponibilidad.; Los errores ConditionalCheckFailed, throttling y fallos desconocidos se traducen de forma determinista y conservan la operación y la causa cuando corresponde. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
