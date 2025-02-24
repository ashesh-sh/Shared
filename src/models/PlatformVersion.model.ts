import { Document, Model, model, Schema, Types } from 'mongoose';
import { IPlatformVersion } from '../types';

export interface PlatformVersionDoc extends Document {
  _id: Types.ObjectId;
  downloadURL: string;
  iosGameVersion: number;
  androidGameVersion: number;
  iosDownloadCount: number;
  androidDownloadCount: number;
  createdBy: Types.ObjectId;
  updatedBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

interface PlatformVersionModel extends Model<PlatformVersionDoc> {
  build(attrs: IPlatformVersion): PlatformVersionDoc;
}

const PlatformVersionSchema = new Schema<PlatformVersionDoc, PlatformVersionModel>(
  {
    downloadURL: {
      type: String,
      required: true,
    },
    iosGameVersion: {
      type: Number,
    },
    androidGameVersion: {
      type: Number,
    },
    iosDownloadCount: {
      type: Number,
    },
    androidDownloadCount: {
      type: Number,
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
  },
);

PlatformVersionSchema.statics.build = (attrs: IPlatformVersion) => {
  return new PlatformVersion(attrs);
};

const PlatformVersion = model<PlatformVersionDoc, PlatformVersionModel>(
  'PlatformVersion',
  PlatformVersionSchema,
  'platformVersions',
);

export { PlatformVersion };
