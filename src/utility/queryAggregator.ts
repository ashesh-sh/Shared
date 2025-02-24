import { Aggregate, Model } from 'mongoose';
import { PaginationType } from '../types';

export const queryAggregator = async (
  _rootModel: Model<any>,
  baseQuery: Aggregate<any[]>,
  pagination?: PaginationType,
) => {
  try {
    const offset = pagination?.offset || 0;
    const limit = pagination?.limit || 20;

    const results = await baseQuery
      .facet({
        rows: [{ $skip: offset }, { $limit: limit }],
        count: [{ $count: 'count' }],
      })
      .exec();

    const rows = results[0]?.rows || [];
    const count = results[0]?.count[0]?.count || 0;

    return { rows, count };
  } catch (err) {
    throw err;
  }
};

export const queryAggregatorAlt = async (
  rootModel: Model<any>,
  baseQuery: Aggregate<any[]>,
  pagination?: PaginationType,
) => {
  try {
    const offset = pagination?.offset || 0;
    const limit = pagination?.limit || 20;

    // @ts-ignore
    const countQuery = rootModel.aggregate(baseQuery._pipeline).count('count');
    const paginatedQuery = baseQuery.skip(offset).limit(limit);

    const [rows, countResult] = await Promise.all([paginatedQuery.exec(), countQuery.exec()]);

    const count = countResult[0]?.count || 0;

    return { rows, count };
  } catch (err) {
    throw err;
  }
};
