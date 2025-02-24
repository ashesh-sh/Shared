import { NextFunction } from 'express';
import Joi from 'joi';
import { RequestValidationError } from '../errors/RequestValidationError';
import { ValidationError } from 'joi';

export const validateRequest = async (input: object, schema: Joi.Schema, next: NextFunction) => {
  schema
    .validateAsync(input, { abortEarly: false, allowUnknown: true })
    .then(() => next())
    .catch((err: ValidationError) => {
      next(new RequestValidationError(err));
    });
};
