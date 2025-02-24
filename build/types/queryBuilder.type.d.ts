import { Model } from 'mongoose';
export interface PaginationType {
    limit: number;
    offset: number;
}
export interface DateRangeType {
    start: string;
    end: string;
    filterBy: string;
}
export interface FiltersType {
    column: string;
    value: any[];
}
export interface Sort {
    [key: string]: 'asc' | 'desc' | 1 | -1;
}
export interface PopulateOption {
    path: string;
    select?: string | object;
    model?: string | Model<any>;
    match?: {
        [key: string]: string;
    };
    options?: object;
    populate?: PopulateOption | PopulateOption[];
    perDocumentLimit?: number;
}
export interface FilterType {
    dateRange?: DateRangeType;
    searchText?: string;
    pagination?: PaginationType;
    sort?: Sort[];
    filterData?: FiltersType[];
}
