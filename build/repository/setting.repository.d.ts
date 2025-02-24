import { ISetting } from '../types';
import { ClientSession, Types } from 'mongoose';
export declare const createSetting: (data: ISetting, session: ClientSession) => Promise<import("../models").SettingDoc>;
export declare const getSettingById: (id: Types.ObjectId) => Promise<(import("mongoose").Document<unknown, {}, import("../models").SettingDoc> & import("../models").SettingDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const updateHolding: (id: Types.ObjectId[], holding: number) => Promise<(import("mongoose").Document<unknown, {}, import("../models").SettingDoc> & import("../models").SettingDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const getSetting: (filter?: Object) => Promise<(import("mongoose").Document<unknown, {}, import("../models").SettingDoc> & import("../models").SettingDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
})[]>;
