import { NextFunction } from 'express';
import Joi from 'joi';
export declare const validateRequest: (input: object, schema: Joi.Schema, next: NextFunction) => Promise<void>;
