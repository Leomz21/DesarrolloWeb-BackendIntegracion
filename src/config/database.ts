import { join } from 'node:path';
import type { DataSourceOptions } from 'typeorm';

// Una sola configuración para la app y para la CLI de migraciones.
export function opcionesBD(env = process.env): DataSourceOptions {
  const produccion = env.NODE_ENV === 'production';
  return {
    type: 'postgres',
    // En la nube suele haber una sola URL (DATABASE_URL) con SSL.
    ...(env.DATABASE_URL
      ? { url: env.DATABASE_URL, ssl: { rejectUnauthorized: false } }
      : {
          host: env.DB_HOST,
          port: Number(env.DB_PORT ?? 5432),
          username: env.DB_USER,
          password: env.DB_PASSWORD,
          database: env.DB_NAME,
        }),
    entities: [join(import.meta.dirname, '../**/*.entity.js')],
    migrations: [join(import.meta.dirname, '../migrations/*.js')],
    synchronize: !produccion, // en producción, SOLO migraciones
    migrationsRun: produccion, // aplica migraciones pendientes al arrancar
  } as DataSourceOptions;
}
