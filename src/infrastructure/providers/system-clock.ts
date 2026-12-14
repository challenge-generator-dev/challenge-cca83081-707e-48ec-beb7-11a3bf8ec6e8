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