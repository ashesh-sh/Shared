import { Document, Model, model, Schema, Types } from 'mongoose';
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

const AnnouncementSchema = new Schema<AnnouncementDoc, AnnouncementModel>(
  {
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    isMaintenance: {
      type: Boolean,
      default: false,
    },
    isDeleted: {
      type: Boolean,
      default: false,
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

AnnouncementSchema.statics.build = (attrs: IAnnouncement) => {
  return new Announcement(attrs);
};

const Announcement = model<AnnouncementDoc, AnnouncementModel>('Announcement', AnnouncementSchema, 'announcements');

export { Announcement };
