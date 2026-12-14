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