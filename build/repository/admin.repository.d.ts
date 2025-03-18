import { Types, ClientSession } from 'mongoose';
import { AdminDoc } from '../models';
import { IAdmin, IAdminTransaction, IAnnouncement, ITrustedPartner, Sort } from '../types';
import { PaginationType } from '../types';
export declare const createAdmin: (data: IAdmin, session: ClientSession) => Promise<AdminDoc>;
export declare const listAdmins: (filter?: object, pagination?: PaginationType, sort?: Sort[]) => Promise<{
    rows: any;
    count: any;
}>;
export declare const findAdminByUsername: (username: string) => Promise<(import("mongoose").Document<unknown, {}, AdminDoc> & AdminDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const findAdminById: (_id: Types.ObjectId) => Promise<any[]>;
export declare const createAdminTransaction: (data: IAdminTransaction, session?: ClientSession) => Promise<import("../models").AdminTransactionDoc>;
export declare const updateAdminBalance: (id: Types.ObjectId, balance: number, session?: ClientSession) => Promise<AdminDoc>;
export declare const updateCryptoBalance: (id: Types.ObjectId, cryptoBalance: number, session?: ClientSession) => Promise<AdminDoc>;
export declare const updateAdminPassword: (id: Types.ObjectId, password: string) => Promise<AdminDoc>;
export declare const updateAdminLastLogin: (id: Types.ObjectId) => Promise<AdminDoc | null>;
export declare const findAdminChild: (id: Types.ObjectId, searchText?: string) => Promise<any[]>;
export declare const toggleAdminStatus: (id: Types.ObjectId, status: boolean) => Promise<(import("mongoose").Document<unknown, {}, AdminDoc> & AdminDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const createAnnouncement: (data: IAnnouncement) => Promise<import("../models").AnnouncementDoc>;
export declare const listAnnouncements: (filter?: object, sort?: Sort[], pagination?: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
export declare const findAnnouncementById: (id: Types.ObjectId) => Promise<(import("mongoose").Document<unknown, {}, import("../models").AnnouncementDoc> & import("../models").AnnouncementDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const destroyAnnouncement: (id: Types.ObjectId) => Promise<(import("mongoose").Document<unknown, {}, import("../models").AnnouncementDoc> & import("../models").AnnouncementDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const updateAnnouncement: (id: Types.ObjectId, data: IAnnouncement) => Promise<(import("mongoose").Document<unknown, {}, import("../models").AnnouncementDoc> & import("../models").AnnouncementDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const findChildByAdminId: (id: Types.ObjectId, searchText?: string, pagination?: PaginationType) => Promise<any[]>;
export declare const getChildByAdminId: (filter: object) => Promise<any[]>;
export declare const createTrustedPartner: (data: ITrustedPartner) => Promise<import("../models").TrustedPartnerDoc>;
export declare const listTrustedPartner: (filter?: object, sort?: Sort[], pagination?: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
export declare const updateTrustedPartner: (id: Types.ObjectId, data: Partial<ITrustedPartner>) => Promise<(import("mongoose").Document<unknown, {}, import("../models").TrustedPartnerDoc> & import("../models").TrustedPartnerDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const findTrustedPartnerById: (id: Types.ObjectId) => Promise<(import("mongoose").Document<unknown, {}, import("../models").TrustedPartnerDoc> & import("../models").TrustedPartnerDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const destroyTrustedPartner: (id: Types.ObjectId) => Promise<(import("mongoose").Document<unknown, {}, import("../models").TrustedPartnerDoc> & import("../models").TrustedPartnerDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
