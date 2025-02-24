import { CustomError } from './CustomError';
export declare class NotAuthenticatedError extends CustomError {
    statusCode: number;
    constructor();
    serializeErrors(): {
        message: string;
    }[];
}
