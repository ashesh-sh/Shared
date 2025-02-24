import { IOtp } from '../types';
import { Otp } from '../models/Otp.model';

export const createOtp = async (input: IOtp) => {
  try {
    const otp = Otp.build(input);
    return await otp.save();
  } catch (err) {
    throw err;
  }
};

export const getOtpById = async (id: string) => {
  try {
    return Otp.findById(id);
  } catch (err) {
    throw err;
  }
};

export const getOtpByPhone = async (phoneNumber: string, countryCode: string, pin?: string) => {
  try {
    return Otp.findOne({
      phoneNumber,
      countryCode,
      ...(pin && {
        pin,
      }),
    });
  } catch (err) {
    throw err;
  }
};

export const getOtpByEmail = async (email: string, pin?: string) => {
  try {
    return Otp.findOne({
      email,
      ...(pin && {
        pin,
      }),
    });
  } catch (err) {
    throw err;
  }
};

export const updateOtp = async (id: string, phoneNumber?: string, email?: string) => {
  try {
    return await Otp.findOneAndUpdate({ _id: id, phoneNumber, email }, { isUsed: true });
  } catch (err) {
    throw err;
  }
};

export const getOtpByPhoneNumber = async (phoneNumber?: string, email?: string) => {
  try {
    return Otp.findOne({ phoneNumber, email, isUsed: false }).sort({
      createdAt: -1,
    });
  } catch (err) {
    throw err;
  }
};
