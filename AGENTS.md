# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de CRUD de productos en DynamoDB con Express**.

| | |
|---|---|
| Tema | CRUD de productos con Express y DynamoDB |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | capas con puertos y adaptadores: adaptador HTTP con Express, casos de uso de aplicacion, nucleo de dominio e infraestructura DynamoDB |
| Tiempo estimado | 8 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1190.0
- @aws-sdk/lib-dynamodb 3.1190.0
- dotenv 18.0.10
- express 4.22.3
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `npm install --no-audit --no-fund && npm run build && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial y creación de la API**: Proyecto configurado con Express y DynamoDB, y rutas básicas para CRUD de productos.
- **Fase 2 — Implementación de operaciones CRUD**: Operaciones CRUD funcionales para productos en DynamoDB con validaciones aplicadas.
- **Fase 3 — Pruebas unitarias con Jest**: Pruebas unitarias completas para las operaciones CRUD de productos.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/domain/services/product-input-validator.ts` — La pieza p2 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/services/product-service.ts` — La pieza p3 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/dynamodb/dynamo-product-repository.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/domain/services/product-error-translator.ts` — La pieza p5 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y creación de la API | Diseño de adaptadores HTTP con Express y traducción de errores de dominio | — | Express registra POST /products, GET /products, GET /products/:id, PATCH /products/:id y DELETE /products/:id, delegando la lógica en ProductUseCases y ProductValidation.; La configuración de puerto, tabla y endpoint se obtiene del entorno y permanece como composición no exclusiva; ProductApi no instancia ni importa el cliente de DynamoDB.; Las entradas inválidas producen HTTP 400 con detalles por campo y los errores de dominio conocidos se traducen a respuestas HTTP sin exponer detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de la API | Validación y normalización de entradas en el núcleo | `src/domain/services/product-input-validator.ts:ProductInputValidator` | Express registra POST /products, GET /products, GET /products/:id, PATCH /products/:id y DELETE /products/:id, delegando la lógica en ProductUseCases y ProductValidation.; La configuración de puerto, tabla y endpoint se obtiene del entorno y permanece como composición no exclusiva; ProductApi no instancia ni importa el cliente de DynamoDB.; Las entradas inválidas producen HTTP 400 con detalles por campo y los errores de dominio conocidos se traducen a respuestas HTTP sin exponer detalles internos. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de operaciones CRUD | Orquestación de casos de uso CRUD e invariantes de aplicación | `src/application/services/product-service.ts:ProductService` | ProductService implementa crear, listar, consultar, actualizar y eliminar productos usando únicamente el puerto ProductRepository.; DynamoProductRepository persiste y consulta productos con escrituras condicionales para detectar duplicados y modificaciones o eliminaciones de productos inexistentes.; Los errores del cliente de DynamoDB se delegan al puerto PersistenceErrorTranslator y no se filtran excepciones del SDK hacia ProductService ni hacia Express. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de operaciones CRUD | Persistencia DynamoDB con mapeo de items y escrituras condicionales | `src/infrastructure/persistence/dynamodb/dynamo-product-repository.ts:DynamoProductRepository` | ProductService implementa crear, listar, consultar, actualizar y eliminar productos usando únicamente el puerto ProductRepository.; DynamoProductRepository persiste y consulta productos con escrituras condicionales para detectar duplicados y modificaciones o eliminaciones de productos inexistentes.; Los errores del cliente de DynamoDB se delegan al puerto PersistenceErrorTranslator y no se filtran excepciones del SDK hacia ProductService ni hacia Express. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Pruebas unitarias con Jest | Mapeo determinista de fallos de persistencia a errores de dominio | `src/domain/services/product-error-translator.ts:ProductErrorTranslator` | La suite Jest ejecuta los casos de aceptación de p1 a p5 sin red, sin servidor HTTP activo y sin una tabla DynamoDB real.; Las cinco operaciones CRUD tienen al menos una comprobación exitosa y las rutas de error verifican validación, inexistencia, duplicidad y falta de disponibilidad.; Los errores ConditionalCheckFailed, throttling y fallos desconocidos se traducen de forma determinista y conservan la operación y la causa cuando corresponde. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Referencias colgando (1)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `src/server.ts` — `Response.status`
      Se invoca `status` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (30)

- `package.json`
- `tsconfig.json`
- `src/config/environment.ts`
- `src/config/dynamodb-client.ts`
- `src/domain/models/product.ts`
- `src/domain/models/persistence-operation-context.ts`
- `src/domain/errors/product-errors.ts`
- `src/domain/ports/product-repository.ts`
- `src/domain/services/product-input-validator.ts`
- `src/application/services/product-service.ts`
- `src/infrastructure/persistence/dynamodb/dynamo-product-repository.ts`
- `src/domain/services/product-error-translator.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/domain/ports/persistence-error-translator.ts`
- `src/application/ports/product-use-cases.ts`
- `src/application/ports/product-validation.ts`
- `src/application/ports/id-generator.ts`
- `src/application/ports/clock.ts`
- `src/infrastructure/providers/uuid-id-generator.ts`
- `src/infrastructure/providers/system-clock.ts`
- `src/interfaces/http/product-api.ts`
- `src/testing/in-memory-product-repository.ts`
- `src/main.ts`
- `src/app.ts`
- `src/server.ts`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/config` (presente)
- `src/domain` (presente)
- `src/domain/errors` (presente)
- `src/domain/models` (presente)
- `src/domain/ports` (presente)
- `src/domain/services` (presente)
- `src/application` (presente)
- `src/application/ports` (presente)
- `src/application/services` (presente)
- `src/infrastructure` (presente)
- `src/infrastructure/persistence` (presente)
- `src/infrastructure/persistence/dynamodb` (presente)
- `src/infrastructure/providers` (presente)
- `src/interfaces` (presente)
- `src/interfaces/http` (presente)
- `src/testing` (presente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **capas con puertos y adaptadores: adaptador HTTP con Express, casos de uso de aplicacion, nucleo de dominio e infraestructura DynamoDB**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest (corrida e2e c2-1)
- Mision: Persistir y consultar productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
