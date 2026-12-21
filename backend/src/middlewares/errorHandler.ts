import type { ErrorRequestHandler } from 'express';
import { env } from '../config/env';

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next): void => {
  console.error(error);
  const statusCode =
    typeof error === 'object' &&
    error !== null &&
    'statusCode' in error &&
    typeof error.statusCode === 'number'
      ? error.statusCode
      : 500;

  response.status(statusCode).json({
    error:
      env.NODE_ENV === 'production' && statusCode === 500
        ? 'Internal server error'
        : error instanceof Error
          ? error.message
          : 'Internal server error',
  });
};
