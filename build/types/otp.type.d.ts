export interface IOtp {
    id?: string;
    pin: string;
    isUsed?: boolean;
    email?: string;
    phoneNumber?: string;
    isResendRequest?: boolean;
    expiration: number;
    countryCode?: string;
    deviceId?: string;
}
