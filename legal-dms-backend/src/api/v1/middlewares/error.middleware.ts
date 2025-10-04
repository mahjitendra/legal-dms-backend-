import { Request, Response, NextFunction } from 'express';
import { BaseException } from '../../../exceptions/base.exception';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorMiddleware = (err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof BaseException) {
    return res.status(err.statusCode).json({
      message: err.message,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      errors: (err as any).errors || undefined,
    });
  }

  // For unhandled errors
  console.error(err); // It's good practice to log the full error

  return res.status(500).json({
    message: 'Internal Server Error',
  });
};