import { IOtp } from '../types';
export declare const createOtp: (input: IOtp) => Promise<import("../models/Otp.model").OtpDoc>;
export declare const getOtpById: (id: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models/Otp.model").OtpDoc> & import("../models/Otp.model").OtpDoc & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const getOtpByPhone: (phoneNumber: string, countryCode: string, pin?: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models/Otp.model").OtpDoc> & import("../models/Otp.model").OtpDoc & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const getOtpByEmail: (email: string, pin?: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models/Otp.model").OtpDoc> & import("../models/Otp.model").OtpDoc & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const updateOtp: (id: string, phoneNumber?: string, email?: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models/Otp.model").OtpDoc> & import("../models/Otp.model").OtpDoc & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const getOtpByPhoneNumber: (phoneNumber?: string, email?: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models/Otp.model").OtpDoc> & import("../models/Otp.model").OtpDoc & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}) | null>;
