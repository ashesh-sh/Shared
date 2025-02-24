import { Types } from 'mongoose';
import { IServerLog } from '../types/serverLog.type';
import { DateRangeType, FiltersType, PaginationType, Sort } from '../types';
export declare const createServerLog: (data: IServerLog) => Promise<import("../models").ServerLogDoc>;
export declare const listServerLog: (searchText?: string, pagination?: PaginationType, dateRange?: DateRangeType, filterData?: FiltersType[], sort?: Sort[]) => Promise<{
    rows: any;
    count: any;
}>;
export declare const findLogById: (id: Types.ObjectId) => Promise<(import("mongoose").Document<unknown, {}, import("../models").ServerLogDoc> & import("../models").ServerLogDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const destroyServerLog: (filter: object) => Promise<import("mongodb").DeleteResult | undefined>;
