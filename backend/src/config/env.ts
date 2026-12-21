import dotenv from 'dotenv';

dotenv.config();

function parseInteger(name: string, value: string | undefined, fallback: number): number {
  const parsed = value === undefined || value === '' ? fallback : Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`${name} must be an integer between 1 and 65535.`);
  }
  return parsed;
}

function parseBoolean(name: string, value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === '') {
    return fallback;
  }
  if (value.toLowerCase() === 'true') {
    return true;
  }
  if (value.toLowerCase() === 'false') {
    return false;
  }
  throw new Error(`${name} must be either "true" or "false".`);
}

const nodeEnv = process.env.NODE_ENV || 'development';
if (!['development', 'test', 'production'].includes(nodeEnv)) {
  throw new Error('NODE_ENV must be development, test, or production.');
}

export const env = {
  PORT: parseInteger('PORT', process.env.PORT, 5000),
  NODE_ENV: nodeEnv,
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: parseInteger('DB_PORT', process.env.DB_PORT, 3306),
  DB_USER: process.env.DB_USER || '',
  DB_PASSWORD: process.env.DB_PASSWORD || '',
  DB_NAME: process.env.DB_NAME || '',
  DB_SSL: parseBoolean('DB_SSL', process.env.DB_SSL, true),
};
