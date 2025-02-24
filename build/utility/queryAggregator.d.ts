import { Aggregate, Model } from 'mongoose';
import { PaginationType } from '../types';
export declare const queryAggregator: (_rootModel: Model<any>, baseQuery: Aggregate<any[]>, pagination?: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
export declare const queryAggregatorAlt: (rootModel: Model<any>, baseQuery: Aggregate<any[]>, pagination?: PaginationType) => Promise<{
    rows: any[];
    count: any;
}>;
