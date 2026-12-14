/**
 * Puerto de salida que abstrae la generacion de identidades.
 * Permite sustituir el generador real por uno determinista en las pruebas.
 */
export interface IdGenerator {
  /** Devuelve un identificador unico para un nuevo producto. */
  next(): string;
}

export type IdGeneratorPort = IdGenerator;