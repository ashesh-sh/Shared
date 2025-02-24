import { Document, Model, model, Schema, Types } from 'mongoose';
import { ISetting } from '../types';

export interface SettingDoc extends Document {
  _id: Types.ObjectId;
  adminId: Types.ObjectId;
  grandJP: boolean;
  grandJPLimit: number;
  majorJP: boolean;
  majorJPLimit: number;
  minorJP: boolean;
  minorJPLimit: number;
  miniJP: boolean;
  miniJPLimit: number;
  grandScore: number;
  majorScore: number;
  minorScore: number;
  miniScore: number;
  miniShareNum: number;
  maxShareNum: number;
  minHolding: number;
  maxHolding: number;
  holding: number;
  dollarStatus: boolean;
  createdBy?: Types.ObjectId;
  updatedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

interface SettingModel extends Model<SettingDoc> {
  build(attrs: ISetting): SettingDoc;
}

const SettingSchema = new Schema<SettingDoc, SettingModel>(
  {
    adminId: {
      type: Schema.Types.ObjectId,
      required: false,
    },
    grandJP: {
      type: Boolean,
    },
    grandJPLimit: {
      type: Number,
      default: 1500,
    },
    majorJP: {
      type: Boolean,
    },
    majorJPLimit: {
      type: Number,
      default: 500,
    },
    minorJP: {
      type: Boolean,
    },
    minorJPLimit: {
      type: Number,
      default: 100,
    },
    miniJP: {
      type: Boolean,
    },
    miniJPLimit: {
      type: Number,
      default: 100,
    },
    grandScore: {
      type: Number,
      default: 1500,
    },
    majorScore: {
      type: Number,
      default: 1500,
    },
    minorScore: {
      type: Number,
      default: 100,
    },
    miniScore: {
      type: Number,
      default: 20,
    },
    miniShareNum: {
      type: Number,
      default: 2,
    },
    maxShareNum: {
      type: Number,
      default: 8,
    },
    minHolding: {
      type: Number,
      default: 0,
    },
    maxHolding: {
      type: Number,
      default: 100,
    },
    holding: {
      type: Number,
      default: 30,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
    },
    dollarStatus: {
      type: Boolean,
    },
  },
  {
    timestamps: true,
  },
);

SettingSchema.statics.build = (attrs: ISetting) => {
  return new Setting(attrs);
};

const Setting = model<SettingDoc, SettingModel>('Setting', SettingSchema, 'settings');

export { Setting };
