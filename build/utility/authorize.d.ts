import { UserPayload } from '../types';
export declare const authorize: (user: UserPayload, authorizedRoles: string[]) => Promise<boolean>;
