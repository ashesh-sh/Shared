import { Document, Model, model, Schema, ObjectId, Types } from 'mongoose';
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

const ServerLogSchema = new Schema<ServerLogDoc, ServerLogModel>(
  {
    userContext: {
      type: Schema.Types.Mixed,
      default: JSON.stringify({}),
    },
    parameters: {
      type: Schema.Types.Mixed,
      default: {},
    },
    path: {
      type: String,
      required: true,
    },
    response: {
      type: Schema.Types.Mixed,
      default: JSON.stringify({}),
    },
    logLevel: {
      type: String,
      enum: Object.values(LogLevel),
    },
    createdBy: {
      type: Schema.Types.ObjectId,
    },
  },
  {
    timestamps: true,
  },
);

ServerLogSchema.statics.build = (attrs: IServerLog) => {
  return new ServerLog(attrs);
};

ServerLogSchema.statics.filterableAttributes = () => ['logLevel'];
ServerLogSchema.statics.dateRangeAttributes = () => ['createdAt', 'updatedAt'];
ServerLogSchema.statics.searchAbleAttributes = () => ['logLevel', 'parameters', 'response'];

const ServerLog = model<ServerLogDoc, ServerLogModel>('ServerLog', ServerLogSchema, 'serverLogs');

export { ServerLog };
