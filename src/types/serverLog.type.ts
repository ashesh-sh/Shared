import { UserPayload } from './user.type';

export interface IServerLog {
    userContext: Partial<UserPayload>;
    parameters: any;
    path: string;
    logLevel: LogLevel;
    response: any;
}

export enum LogLevel {
    ERROR = 'ERROR',
    INFO = 'INFO',
    VERBOSE = 'VERBOSE',
    WARN = 'WARN',
}
