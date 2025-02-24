import { Document, Model, model, Schema, Types } from 'mongoose';
import { IPlayerLoginLog } from '../index';

interface PlayerLoginLogModel extends Model<PlayerLoginLogDoc> {
  build(attrs: IPlayerLoginLog): PlayerLoginLogDoc;
}

export interface PlayerLoginLogDoc extends Document {
  _id: Types.ObjectId;
  playerId: Types.ObjectId;
  ipAddress?: string;
  deviceType?: string;
  deviceModel?: string;
  deviceOs?: string;
  deviceOsVersion?: string;
  browser?: string;
  browserVersion?: string;
  createdAt: Date;
  updatedAt: Date;
}

const playerLoginLogSchema = new Schema<PlayerLoginLogDoc, PlayerLoginLogModel>(
  {
    playerId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    ipAddress: {
      type: String,
    },
    deviceType: {
      type: String,
    },
    deviceModel: {
      type: String,
    },
    deviceOs: {
      type: String,
    },
    deviceOsVersion: {
      type: String,
    },
    browser: {
      type: String,
    },
    browserVersion: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);
playerLoginLogSchema.statics.build = (attrs: IPlayerLoginLog) => new PlayerLoginLog(attrs);
const PlayerLoginLog = model<PlayerLoginLogDoc, PlayerLoginLogModel>(
  'PlayerLoginLog',
  playerLoginLogSchema,
  'playerLoginLogs',
);

export { PlayerLoginLog };
