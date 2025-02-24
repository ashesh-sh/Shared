import { UserPayload } from '../types';
/**
 *
 * @param password plain password
 * @return hashed password
 */
export declare const hash: (password: string) => string;
/**
 *
 * @param password plain password
 * @param hashedPassword hashed password
 * @return true/false
 */
export declare const compare: (password: string, hashedPassword: string) => boolean;
/**
 *
 * @param user user details
 * @param secret string
 * @param refresh boolean
 * @return Jwt Token
 */
export declare const jwtSign: (user: UserPayload, refresh: boolean | undefined, secret: string) => string;
export declare const decode: (token: string) => string | import("jsonwebtoken").JwtPayload;
