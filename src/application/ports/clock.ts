/**
 * Puerto de salida que abstrae el reloj del sistema.
 * La aplicacion obtiene de aqui los instantes usados en las marcas de tiempo.
 */
export interface Clock {
  /** Devuelve el instante actual. */
  now(): Date;
}

export type ClockPort = Clock;