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