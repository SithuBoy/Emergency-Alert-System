import { pingDatabase } from '../../config/db';

export interface HealthStatus {
  status: 'ok' | 'degraded';
  api: 'ok';
  database: 'ok' | 'unavailable';
}

export async function getHealthStatus(): Promise<HealthStatus> {
  try {
    await pingDatabase();
    return { status: 'ok', api: 'ok', database: 'ok' };
  } catch {
    return { status: 'degraded', api: 'ok', database: 'unavailable' };
  }
}
