import { Document, Model, Types } from 'mongoose';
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
declare const PlatformVersion: PlatformVersionModel;
export { PlatformVersion };
