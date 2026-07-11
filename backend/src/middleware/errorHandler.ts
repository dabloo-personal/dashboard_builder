import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('[Error Handler]:', err);

  // Mongoose invalid Object ID
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    res.status(400).json({
      status: 'error',
      message: 'Malformed resource identification key (invalid ObjectId)'
    });
    return;
  }

  // Custom Service Errors
  if (err.message && (err.message.includes('not found') || err.message.includes('NotFound'))) {
    res.status(404).json({
      status: 'error',
      message: err.message
    });
    return;
  }

  // Fallback
  res.status(err.statusCode || 500).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' ? { stack: err.stack } : {})
  });
};
