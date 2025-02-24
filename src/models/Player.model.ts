import { Document, Model, model, Schema, Types } from 'mongoose';
import { IPlayer } from '../types';
import { AdminDoc } from './Admin.model';
import { SettingDoc } from './Setting.model';
import { PlayerRegSource } from '../types';

export interface PlayerDoc extends Document {
  _id: Types.ObjectId;
  name?: string;
  username: string;
  password: string;
  phoneNumber?: string;
  email?: string;
  countryCode?: string;
  status?: boolean;
  isDeleted?: boolean;
  balance?: number;
  cryptoBalance?: Types.Decimal128;
  regSource: PlayerRegSource;
  won?: number;
  spent?: number;
  totalWon?: number;
  totalSpent?: number;
  bonusAmount?: number;
  grandJPWon?: number;
  grandJPWonCount?: number;
  miniJPWon?: number;
  miniJPWonCount?: number;
  generalWon?: number;
  generalWonCount?: number;
  isOnline?: boolean;
  isPlaying?: boolean;
  settingId: Types.ObjectId;
  isGuest?: boolean;
  deviceIds?: string[];
  lastLogin?: Date;
  socketId?: string;
  createdBy?: Types.ObjectId;
  updatedBy?: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
  store?: Partial<AdminDoc>;
  settings?: Partial<SettingDoc>;
}

interface PlayerModel extends Model<PlayerDoc> {
  build(attrs: IPlayer): PlayerDoc;
}

const PlayerSchema = new Schema<PlayerDoc, PlayerModel>(
  {
    name: {
      type: String,
      required: false,
    },
    username: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
    },
    email: {
      type: String,
    },
    countryCode: {
      type: String,
    },
    isGuest: {
      type: Boolean,
    },
    status: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    balance: {
      type: Number,
      default: 0,
    },
    cryptoBalance: {
      type: Types.Decimal128,
      default: 0,
    },
    regSource: {
      type: String,
      default: PlayerRegSource.affiliate,
      enum: PlayerRegSource,
    },
    won: {
      type: Number,
      default: 0,
    },
    spent: {
      type: Number,
      default: 0,
    },

    totalWon: {
      type: Number,
      default: 0,
    },
    totalSpent: {
      type: Number,
      default: 0,
    },
    bonusAmount: {
      type: Number,
      default: 0,
    },
    grandJPWon: {
      type: Number,
      default: 0,
    },
    grandJPWonCount: {
      type: Number,
      default: 0,
    },
    miniJPWon: {
      type: Number,
      default: 0,
    },
    miniJPWonCount: {
      type: Number,
      default: 0,
    },
    generalWon: {
      type: Number,
      default: 0,
    },
    generalWonCount: {
      type: Number,
      default: 0,
    },
    settingId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    deviceIds: [{ type: String }],
    isOnline: {
      type: Boolean,
      default: false,
    },
    isPlaying: {
      type: Boolean,
      default: false,
    },
    lastLogin: {
      type: Date,
    },
    socketId: {
      type: String,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc: any, ret: any) {
        delete ret.password;
      },
    },
  },
);

PlayerSchema.statics.build = (attrs: IPlayer) => {
  return new Player(attrs);
};

const Player = model<PlayerDoc, PlayerModel>('Player', PlayerSchema, 'players');

export { Player };
