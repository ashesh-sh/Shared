import { CustomError } from './CustomError';
import { httpCodes } from '../index';

export class NotAuthenticatedError extends CustomError {
  statusCode = httpCodes.UNAUTHORIZED;

  constructor() {
    super('Not Authorized');

    Object.setPrototypeOf(this, NotAuthenticatedError.prototype);
  }

  serializeErrors() {
    return [{ message: 'Not authorized' }];
  }
}
