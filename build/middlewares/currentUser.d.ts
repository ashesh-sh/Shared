import { NextFunction, Response, Request } from 'express';
import { UserPayload } from '../types';
declare global {
    namespace Express {
        interface Request {
            currentUser: UserPayload;
        }
    }
}
export declare const currentUser: <P = any, Q = any, B = any>(req: Request<P, any, B, Q>, _res: Response, next: NextFunction) => Promise<void>;
