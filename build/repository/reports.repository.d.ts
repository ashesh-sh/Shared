import { PaginationType, Sort } from '../types';
export declare const storeWiseReport: (filer?: object, pagination?: PaginationType, sort?: Sort[]) => Promise<{
    rows: any;
    count: any;
}>;
export declare const adminTransactionReport: (filter?: object, sort?: Sort[], pagination?: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
export declare const playerTransactionReport: (filter?: object, sort?: Sort[], pagination?: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
export declare const storeOverallReport: (filer?: object, sort?: Sort[]) => Promise<any[]>;
export declare const gameReport: (filer?: object, sort?: Sort[], pagination?: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
export declare const adminReport: (filer: object, sort?: Sort[], pagination?: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
export declare const getPlayerGameTransaction: (filter?: object, pagination?: PaginationType, sort?: Sort[]) => Promise<{
    rows: any;
    count: any;
}>;
export declare const getAdminGameRecord: (filter: object) => Promise<any[]>;
export declare const storePlayerReport: (filer: object, sort?: Sort[], pagination?: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
export declare const gameReportNew: (filer?: object, sort?: Sort[], pagination?: PaginationType) => Promise<any[]>;
export declare const cryptoTransactionReport: (filter?: object, sort?: Sort[], pagination?: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
export declare const adminWalletTransactionReport: (filter?: object, sort?: Sort[], pagination?: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
export declare const playerWalletTransactionReport: (filter?: object, sort?: Sort[], pagination?: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
