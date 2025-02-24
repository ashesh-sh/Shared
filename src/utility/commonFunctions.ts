import { Types } from 'mongoose';
import { findAdminById } from '../repository';
import { AdminDoc, PlayerTransaction } from '../models';
import { getAveragePlayerTransaction } from '../repository/player.repository';
import { GameTransaction } from '../models/GameTransaction.model';
import { TransactionType } from '../types';

export const weightedRandom = <T>(items: T[], inputWeights: number[]) => {
  let i;
  const weights = [...inputWeights];
  for (i = 0; i < weights.length; i++) weights[i] += weights[i - 1] || 0;
  const random = Math.random() * weights[weights.length - 1];
  for (i = 0; i < weights.length; i++) if (weights[i] > random) break;
  return items[i];
};
export const selectRandomFromArray = <T>(array: T[]) => {
  const random = Math.floor(Math.random() * array.length);
  return array[random];
};
export const randomBetweenTwoNumbers = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1) + min);
};
export const getNumberOfRandomFromList = (list: number[], numberOfItems: number) => {
  const result = new Array(numberOfItems);
  let len = list.length;
  const taken = new Array(len);
  if (numberOfItems > len) {
    throw new RangeError('getRandom: more elements taken than available');
  }
  while (numberOfItems--) {
    const x = Math.floor(Math.random() * len);
    result[numberOfItems] = list[x in taken ? taken[x] : x];
    taken[x] = --len in taken ? taken[len] : len;
  }
  return result;
};
export function transposeMatrix(matrix: number[][]) {
  const transposedMatrix: number[][] = [];

  for (let i = 0; i < matrix[0].length; i++) {
    transposedMatrix[i] = [];
    for (let j = 0; j < matrix.length; j++) {
      transposedMatrix[i][j] = matrix[j][i];
    }
  }

  return transposedMatrix;
}

export const getWinableAmount = async (playerId: Types.ObjectId, adminId: Types.ObjectId, balance: number) => {
  const admins: AdminDoc[] = await findAdminById(adminId);
  const admin = admins[0];
  const totalAdminRecharge = admin.totalRecharged || 0;
  const totalAdminRedeem = admin.totalRedeemed || 0;
  const totalWinableAmount = ((120 - admin.settings?.holding!) * totalAdminRecharge) / 100;
  const winableAmount = totalWinableAmount - totalAdminRedeem - balance;
  const latestTransaction = await getLatestPlayerRecharge(playerId);
  if (!latestTransaction) {
    return winableAmount;
  }
  if (winableAmount <= balance) {
    return latestTransaction?.balanceAfter * 1.5 - balance;
  }
  return winableAmount;
};

export const getLatestPlayerRecharge = async (playerId: Types.ObjectId) => {
  return await PlayerTransaction.findOne({ playerId: playerId }).sort({ createdAt: -1 });
  // return await getAveragePlayerTransaction(playerId);
};

export const getChangeableWeight = async (playerIdObject: Types.ObjectId) => {
  const lastRecharge = await PlayerTransaction.findOne({
    playerId: playerIdObject,
    transactionType: TransactionType.recharge,
  }).sort({ createdAt: -1 });

  if (!lastRecharge) {
    return true;
  }
  const player = await GameTransaction.aggregate([
    {
      $match: {
        playerId: playerIdObject,
        createdAt: {
          $gt: lastRecharge?.createdAt,
        },
      },
    },
    {
      $group: {
        _id: '$playerId',
        totalSpent: { $sum: '$spent' },
        totalWon: { $sum: '$won' },
      },
    },
    {
      $addFields: {
        averageTotal: { $divide: [{ $add: ['$totalSpent', '$totalWon'] }, 2] },
      },
    },
  ]);
  if (player.length === 0) {
    return true;
  }
  return player[0].averageTotal <= 8 * lastRecharge?.transactionAmount;
};
