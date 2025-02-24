import { Setting } from '../models';
import { ISetting } from '../types';
import { ClientSession, Types } from 'mongoose';

export const createSetting = async (data: ISetting, session: ClientSession) => {
  try {
    const setting = Setting.build(data);
    return await setting.save({ session });
  } catch (err) {
    throw err;
  }
};

export const getSettingById = async (id: Types.ObjectId) => {
  try {
    return await Setting.findById(id);
  } catch (err) {
    throw err;
  }
};

export const updateHolding = async (id: Types.ObjectId[], holding: number) => {
  try {
    return await Setting.findByIdAndUpdate(id, { holding }, { new: true });
  } catch (err) {
    throw err;
  }
};

export const getSetting = async (filter?: Object) => {
  try {
    filter = filter || {};
    return await Setting.find(filter);
  } catch (err) {
    throw err;
  }
};
