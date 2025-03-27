import { PaginationType, Sort, TransactionType } from '../types';
import {
  AdminTransaction,
  GameTransaction,
  CryptoTransaction,
  PlayerTransaction,
  AdminWalletTransaction,
  PlayerWalletTransaction,
} from '../models';
import { queryAggregator } from '../utility/queryAggregator';
import { Types } from 'mongoose';

export const storeWiseReport = async (filer?: object, pagination?: PaginationType, sort?: Sort[]) => {
  try {
    filer = filer || {};
    sort = sort || [{ createdAt: -1 }];

    const baseQuery = PlayerTransaction.aggregate([
      {
        $lookup: {
          from: 'admins',
          localField: 'adminId',
          foreignField: '_id',
          as: 'adminDetail',
        },
      },
      {
        $unwind: '$adminDetail',
      },
      {
        $match: filer,
      },
      {
        $group: {
          _id: '$adminId',
          totalRecharged: {
            $sum: {
              $cond: [{ $eq: ['$transactionType', TransactionType.recharge] }, '$transactionAmount', 0],
            },
          },
          totalRedeem: {
            $sum: {
              $cond: [{ $eq: ['$transactionType', TransactionType.redeem] }, '$transactionAmount', 0],
            },
          },
          adminDetail: { $first: '$adminDetail' },
        },
      },
      {
        $project: {
          username: '$adminDetail.username',
          currentBalance: '$adminDetail.balance',
          totalRedeem: 1,
          totalRecharged: 1,
          _id: 1,
        },
      },
      {
        $addFields: {
          totalIncome: { $subtract: ['$totalRecharged', '$totalRedeem'] },
          holding: {
            $cond: {
              if: { $eq: ['$totalRecharged', 0] },
              then: 0,
              else: {
                $multiply: [{ $divide: [{ $subtract: ['$totalRecharged', '$totalRedeem'] }, '$totalRecharged'] }, 100],
              },
            },
          },
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);

    return await queryAggregator(PlayerTransaction, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const adminTransactionReport = async (filter?: object, sort?: Sort[], pagination?: PaginationType) => {
  try {
    filter = filter || {};
    sort = sort || [{ createdAt: -1 }];

    const baseQuery = AdminTransaction.aggregate([
      {
        $lookup: {
          from: 'admins',
          localField: 'accountId',
          foreignField: '_id',
          as: 'account',
        },
      },
      {
        $unwind: {
          path: '$account',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: 'admins',
          localField: 'cashierId',
          foreignField: '_id',
          as: 'cashier',
        },
      },
      {
        $unwind: {
          path: '$cashier',
          preserveNullAndEmptyArrays: true,
        },
      },
      { $match: filter },
      {
        $project: {
          _id: 1,
          transactionType: 1,
          balanceBefore: 1,
          balanceAfter: 1,
          transactionAmount: 1,
          remark: 1,
          createdAt: 1,
          account: {
            _id: '$account._id',
            username: '$account.username',
            accountType: '$cashier.accountType',
          },
          cashier: {
            _id: '$cashier._id',
            username: '$cashier.username',
            accountType: '$cashier.accountType',
          },
        },
      },
      {
        $addFields: {
          recharged: {
            $cond: [{ $eq: ['$transactionType', TransactionType.recharge] }, '$transactionAmount', 0],
          },
          redeemed: {
            $cond: [{ $eq: ['$transactionType', TransactionType.redeem] }, '$transactionAmount', 0],
          },
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);

    return await queryAggregator(AdminTransaction, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const playerTransactionReport = async (filter?: object, sort?: Sort[], pagination?: PaginationType) => {
  try {
    filter = filter || {};
    sort = sort || [{ createdAt: -1 }];

    const baseQuery = PlayerTransaction.aggregate([
      {
        $lookup: {
          from: 'players',
          localField: 'playerId',
          foreignField: '_id',
          as: 'player',
        },
      },
      {
        $unwind: {
          path: '$player',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: 'admins',
          localField: 'adminId',
          foreignField: '_id',
          as: 'admin',
        },
      },
      {
        $unwind: {
          path: '$admin',
          preserveNullAndEmptyArrays: true,
        },
      },
      { $match: filter },
      {
        $project: {
          _id: 1,
          transactionType: 1,
          balanceBefore: 1,
          balanceAfter: 1,
          transactionAmount: 1,
          remark: 1,
          createdAt: 1,
          player: {
            _id: '$player._id',
            username: '$player.username',
          },
          admin: {
            _id: '$admin._id',
            username: '$admin.username',
            accountType: '$admin.accountType',
          },
        },
      },
      {
        $addFields: {
          recharged: {
            $cond: [{ $eq: ['$transactionType', TransactionType.recharge] }, '$transactionAmount', 0],
          },
          redeemed: {
            $cond: [{ $eq: ['$transactionType', TransactionType.redeem] }, '$transactionAmount', 0],
          },
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);

    return await queryAggregator(PlayerTransaction, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const storeOverallReport = async (filer?: object, sort?: Sort[]) => {
  try {
    filer = filer || {};
    sort = sort || [{ createdAt: -1 }];

    return await PlayerTransaction.aggregate([
      { $match: filer },
      {
        $group: {
          _id: null,
          totalRecharged: {
            $sum: {
              $cond: [{ $eq: ['$transactionType', TransactionType.recharge] }, '$transactionAmount', 0],
            },
          },
          totalRedeem: {
            $sum: {
              $cond: [{ $eq: ['$transactionType', TransactionType.redeem] }, '$transactionAmount', 0],
            },
          },
        },
      },
      {
        $project: {
          totalRedeem: 1,
          totalRecharged: 1,
          _id: 0,
        },
      },
      {
        $addFields: {
          totalIncome: { $subtract: ['$totalRecharged', '$totalRedeem'] },
          holding: {
            $cond: {
              if: { $eq: ['$totalRecharged', 0] },
              then: 0,
              else: {
                $multiply: [{ $divide: [{ $subtract: ['$totalRecharged', '$totalRedeem'] }, '$totalRecharged'] }, 100],
              },
            },
          },
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);
  } catch (err) {
    throw err;
  }
};

export const gameReport = async (filer?: object, sort?: Sort[], pagination?: PaginationType) => {
  try {
    filer = filer || {};
    sort = sort || [{ createdAt: -1 }];

    const baseQuery = GameTransaction.aggregate([
      { $match: filer },
      {
        $lookup: {
          from: 'games',
          localField: 'gameId',
          foreignField: '_id',
          as: 'game',
        },
      },
      {
        $unwind: {
          path: '$game',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $group: {
          _id: '$gameId',
          totalWon: {
            $sum: '$won',
          },
          totalSpent: {
            $sum: '$spent',
          },
          game: { $first: '$game' },
        },
      },
      {
        $project: {
          totalWon: 1,
          totalSpent: 1,
          gameName: '$game.name',
          _id: 1,
        },
      },
      {
        $addFields: {
          totalIncome: { $subtract: ['$totalSpent', '$totalWon'] },
          holding: {
            $cond: {
              if: { $eq: ['$totalSpent', 0] },
              then: 0,
              else: {
                $multiply: [{ $divide: [{ $subtract: ['$totalSpent', '$totalWon'] }, '$totalSpent'] }, 100],
              },
            },
          },
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]).allowDiskUse(true);

    return await queryAggregator(GameTransaction, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const adminReport = async (filer: object, sort?: Sort[], pagination?: PaginationType) => {
  try {
    sort = sort || [{ holding: -1 }];
    const baseQuery = AdminTransaction.aggregate([
      {
        $lookup: {
          from: 'admins',
          localField: 'cashierId',
          foreignField: '_id',
          as: 'cashier',
        },
      },
      {
        $unwind: {
          path: '$cashier',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $match: filer,
      },
      {
        $group: {
          _id: '$cashierId',
          totalRecharged: {
            $sum: {
              $cond: [{ $eq: ['$transactionType', TransactionType.recharge] }, '$transactionAmount', 0],
            },
          },
          totalRedeem: {
            $sum: {
              $cond: [{ $eq: ['$transactionType', TransactionType.redeem] }, '$transactionAmount', 0],
            },
          },
          cashier: { $first: '$cashier' },
        },
      },
      {
        $project: {
          _id: 1,
          totalRedeem: 1,
          totalRecharged: 1,
          remark: 1,
          createdAt: 1,
          cashier: {
            _id: '$cashier._id',
            username: '$cashier.username',
            accountType: '$cashier.accountType',
          },
        },
      },
      {
        $addFields: {
          totalIncome: { $subtract: ['$totalRecharged', '$totalRedeem'] },
          holding: {
            $multiply: [{ $divide: [{ $subtract: ['$totalRecharged', '$totalRedeem'] }, '$totalRecharged'] }, 100],
          },
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);

    return await queryAggregator(AdminTransaction, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const getPlayerGameTransaction = async (filter?: object, pagination?: PaginationType, sort?: Sort[]) => {
  try {
    filter = filter || {};
    sort = sort || [{ createdAt: -1 }];
    const baseQuery = GameTransaction.aggregate([
      {
        $lookup: {
          from: 'games',
          localField: 'gameId',
          foreignField: '_id',
          as: 'game',
        },
      },
      {
        $unwind: {
          path: '$game',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: 'players',
          localField: 'playerId',
          foreignField: '_id',
          as: 'player',
        },
      },
      {
        $unwind: {
          path: '$player',
          preserveNullAndEmptyArrays: true,
        },
      },
      { $match: filter },
      {
        $project: {
          _id: 1,
          spent: 1,
          won: 1,
          balanceBefore: 1,
          balanceAfter: 1,
          createdAt: 1,
          player: {
            _id: '$player._id',
            username: '$player.username',
          },
          game: {
            _id: '$game._id',
            name: '$game.name',
          },
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);

    return await queryAggregator(GameTransaction, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const getAdminGameRecord = async (filter: object) => {
  try {
    return await GameTransaction.aggregate([
      { $match: filter },
      {
        $group: {
          _id: '$adminId',
          totalWon: {
            $sum: '$won',
          },
          totalLoss: {
            $sum: '$spent',
          },
        },
      },
    ]);
  } catch (error) {
    throw error;
  }
};

export const storePlayerReport = async (filer: object, sort?: Sort[], pagination?: PaginationType) => {
  try {
    sort = sort || [{ holding: -1 }];
    const baseQuery = PlayerTransaction.aggregate([
      {
        $lookup: {
          from: 'admins',
          localField: 'adminId',
          foreignField: '_id',
          as: 'cashier',
        },
      },
      {
        $unwind: {
          path: '$cashier',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $match: filer,
      },
      {
        $group: {
          _id: '$adminId',
          totalRecharged: {
            $sum: {
              $cond: [{ $eq: ['$transactionType', 'recharge'] }, '$transactionAmount', 0],
            },
          },
          totalRedeem: {
            $sum: {
              $cond: [{ $eq: ['$transactionType', 'redeem'] }, '$transactionAmount', 0],
            },
          },
          cashier: { $first: '$cashier' },
        },
      },
      {
        $project: {
          _id: 1,
          totalRedeem: 1,
          totalRecharged: 1,
          remark: 1,
          createdAt: 1,
          cashier: {
            _id: '$cashier._id',
            username: '$cashier.username',
            accountType: '$cashier.accountType',
          },
        },
      },
      {
        $addFields: {
          totalIncome: { $subtract: ['$totalRecharged', '$totalRedeem'] },
          holding: {
            $multiply: [{ $divide: [{ $subtract: ['$totalRecharged', '$totalRedeem'] }, '$totalRecharged'] }, 100],
          },
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);

    return await queryAggregator(PlayerTransaction, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const gameReportNew = async (filer?: object, sort?: Sort[], pagination?: PaginationType) => {
  try {
    filer = filer || {};
    sort = sort || [{ createdAt: -1 }];

    return await GameTransaction.aggregate(
      [
        {
          $match: filer,
        },
        {
          $lookup: {
            from: 'games',
            localField: 'gameId',
            foreignField: '_id',
            as: 'game',
          },
        },
        {
          $unwind: {
            path: '$game',
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $project: {
            won: 1,
            spent: 1,
            game: {
              name: 1,
              _id: 1,
            },
            _id: 1,
            gameId: 1,
          },
        },
      ],
      { allowDiskUse: true },
    );
  } catch (err) {
    throw err;
  }
};

export const cryptoTransactionReport = async (filter?: object, sort?: Sort[], pagination?: PaginationType) => {
  try {
    filter = filter || {};
    sort = sort || [{ createdAt: -1 }];

    const baseQuery = CryptoTransaction.aggregate([
      {
        $lookup: {
          from: 'players',
          localField: 'playerId',
          foreignField: '_id',
          as: 'player',
        },
      },
      {
        $unwind: {
          path: '$player',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: 'admins',
          localField: 'adminId',
          foreignField: '_id',
          as: 'admin',
        },
      },
      {
        $unwind: {
          path: '$admin',
          preserveNullAndEmptyArrays: true,
        },
      },
      { $match: filter },
      {
        $project: {
          _id: 1,
          transactionType: 1,
          balanceBefore: { $toDouble: '$balanceBefore' },
          balanceAfter: { $toDouble: '$balanceAfter' },
          transactionAmount: { $toDouble: '$transactionAmount' },
          payableToken: 1,
          transactionStatus: 1,
          totalOutComeAmount: { $toDouble: '$totalOutComeAmount' },
          payableAmount: { $toDouble: '$payableAmount' },
          qrUrl: 1,
          remark: 1,
          createdAt: 1,
          player: {
            _id: '$player._id',
            username: '$player.username',
          },
          admin: {
            _id: '$admin._id',
            username: '$admin.username',
            accountType: '$admin.accountType',
          },
        },
      },
      {
        $addFields: {
          recharged: {
            $cond: [{ $eq: ['$transactionType', TransactionType.recharge] }, { $toDouble: '$transactionAmount' }, 0],
          },
          redeemed: {
            $cond: [{ $eq: ['$transactionType', TransactionType.redeem] }, { $toDouble: '$transactionAmount' }, 0],
          },
          loaded: {
            $cond: [{ $eq: ['$transactionType', TransactionType.load] }, { $toDouble: '$transactionAmount' }, 0],
          },
          withdrew: {
            $cond: [{ $eq: ['$transactionType', TransactionType.withdraw] }, { $toDouble: '$transactionAmount' }, 0],
          },
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);

    return await queryAggregator(CryptoTransaction, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const adminWalletTransactionReport = async (filter?: object, sort?: Sort[], pagination?: PaginationType) => {
  try {
    filter = filter || {};
    sort = sort || [{ createdAt: -1 }];
    const baseQuery = AdminWalletTransaction.aggregate([
      {
        $lookup: {
          from: 'wallet',
          localField: 'senderId',
          foreignField: 'userId',
          as: 'wallet',
        },
      },
      {
        $unwind: {
          path: '$wallet',
          preserveNullAndEmptyArrays: true,
        },
      },
      { $match: filter },
      {
        $project: {
          _id: 1,
          from: 1,
          to: 1,
          senderId: 1,
          receiverId: 1,
          transactionType: 1,
          initialAmount: 1,
          totalOutComeAmount: 1,
          status: 1,
          createdAt: 1,
          updatedAt: 1,
          wallet: {
            _id: '$wallet._id',
            addressHex: '$wallet.addressHex',
            addressBase58: '$wallet.addressBase58',
          },
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);
    return await queryAggregator(AdminWalletTransaction, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const playerWalletTransactionReport = async (filter?: object, sort?: Sort[], pagination?: PaginationType) => {
  try {
    filter = filter || {};
    sort = sort || [{ createdAt: -1 }];
    const baseQuery = PlayerWalletTransaction.aggregate([
      {
        $lookup: {
          from: 'players',
          localField: 'playerId',
          foreignField: '_id',
          as: 'player',
        },
      },
      {
        $unwind: {
          path: '$player',
          preserveNullAndEmptyArrays: true,
        },
      },
      { $match: filter },
      {
        $project: {
          _id: 1,
          initialAmount: { $toDouble: '$initialAmount' },
          totalOutComeAmount: { $toDouble: '$totalOutComeAmount' },
          to: 1,
          from: 1,
          transactionType: 1,
          status: 1,
          transactionHash: 1,
          createdAt: 1,
          updatedAt: 1,
          player: {
            _id: '$player._id',
            username: '$player.username',
          },
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);

    return await queryAggregator(PlayerWalletTransaction, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};
