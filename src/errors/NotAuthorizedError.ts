import { CustomError } from './CustomError';
import { httpCodes } from '../index';

export class NotAuthorizedError extends CustomError {
  statusCode = httpCodes.FORBIDDEN;

  constructor() {
    super('You are not authenticated to make this request!');

    Object.setPrototypeOf(this, NotAuthorizedError.prototype);
  }

  serializeErrors() {
    return [{ message: 'You are not authenticated to make this request!' }];
  }
}
