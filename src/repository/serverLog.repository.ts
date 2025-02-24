import { ServerLog } from '../models';
import { Types } from 'mongoose';
import { queryAggregator } from '../utility/queryAggregator';
import { IServerLog } from '../types/serverLog.type';
import { DateRangeType, FiltersType, PaginationType, Sort } from '../types';

export const createServerLog = async (data: IServerLog) => {
  try {
    const serverLog = ServerLog.build(data);
    return await serverLog.save();
  } catch (err) {
    throw err;
  }
};

export const listServerLog = async (
  searchText?: string,
  pagination?: PaginationType,
  dateRange?: DateRangeType,
  filterData?: FiltersType[],
  sort?: Sort[],
) => {
  try {
    sort = sort || [{ createdAt: -1 }];
    const baseQuery = ServerLog.aggregate([
      {
        $match: {
          ...(searchText && {
            $or: [
              {
                path: { $regex: searchText, $options: 'i' },
              },
              {
                'response.message': { $regex: searchText, $options: 'i' },
              },
              {
                'userContext.username': { $regex: searchText, $options: 'i' },
              },
            ],
          }),
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);
    return await queryAggregator(ServerLog, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const findLogById = async (id: Types.ObjectId) => {
  try {
    return await ServerLog.findById(id);
  } catch (err) {
    throw err;
  }
};

export const destroyServerLog = async (filter: object) => {
  try {
    if (filter) return await ServerLog.deleteMany(filter);
    return;
  } catch (err) {
    throw err;
  }
};
