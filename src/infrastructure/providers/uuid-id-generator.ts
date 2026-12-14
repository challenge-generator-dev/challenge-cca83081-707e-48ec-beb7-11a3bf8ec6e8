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