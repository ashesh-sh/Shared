import { Document, Model, ObjectId, Types } from 'mongoose';
import { UserPayload } from '../types';
import { IServerLog, LogLevel } from '../types/serverLog.type';
export interface ServerLogDoc extends Document {
    _id: Types.ObjectId;
    userContext: UserPayload;
    parameters: any;
    path: string;
    logLevel: LogLevel;
    response: any;
    serviceName: string;
    createdBy: ObjectId;
    updatedBy: ObjectId;
    createdAt: Date;
    updatedAt: Date;
}
interface ServerLogModel extends Model<ServerLogDoc> {
    build(attrs: IServerLog): ServerLogDoc;
}
declare const ServerLog: ServerLogModel;
export { ServerLog };
