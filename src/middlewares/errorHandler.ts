import { Request, Response, NextFunction } from 'express';
import { CustomError } from '../errors/CustomError';
import { createServerLog, UserPayload } from '../index';
import { LogLevel } from '../types/serverLog.type';

export const errorHandler = async (err: Error, req: Request, res: Response, _next: NextFunction) => {
  await createLogger(err, req);
  if (err instanceof CustomError) {
    return res.status(err.statusCode).json({
      // status: 'error',
      // statusCode: err.statusCode,
      errors: err.serializeErrors(),
    });
  }
  console.error(err);
  return res.status(500).json({
    // status: 'error',
    // statusCode: 500,
    errors: [{ message: 'Something went wrong' }],
  });
};

const createLogger = async (error: Error, req: Request) => {
  try {
    const userContext: Partial<UserPayload> = req.currentUser
      ? {
          _id: req.currentUser?._id,
          username: req.currentUser.username,
        }
      : {};
    const path = req.path;
    const parameters = req.body;
    return await createServerLog({ userContext, path, parameters, logLevel: LogLevel.ERROR, response: error });
  } catch (err) {
    console.error(err);
  }
};
