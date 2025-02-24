import { Document, Model, Types } from 'mongoose';
import { IAnnouncement } from '../types';
export interface AnnouncementDoc extends Document {
    _id: Types.ObjectId;
    title: string;
    message: string;
    isDeleted: boolean;
    isMaintenance?: boolean;
    createdBy?: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}
interface AnnouncementModel extends Model<AnnouncementDoc> {
    build(attrs: IAnnouncement): AnnouncementDoc;
}
declare const Announcement: AnnouncementModel;
export { Announcement };
