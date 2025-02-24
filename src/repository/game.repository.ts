import {
  IActiveGamePlay,
  IFavourite,
  IGame,
  IGameTransaction,
  IJackpotMachineRecord,
  IPlatformVersion,
  ISlotFreeBonus,
  ISpinTime,
  IStoreGame,
  PaginationType,
  Sort,
  SpinType,
} from '../types';
import { GameTransaction } from '../models';
import {
  ActiveGamePlay,
  Admin,
  Favourite,
  Game,
  GameDoc,
  JackpotMachineRecord,
  PlatformVersion,
  SlotFreeBonus,
  SlotFreeBonusDoc,
  SpinTime,
} from '../models';
import { Types, startSession, ClientSession } from 'mongoose';
import { queryAggregator } from '../utility/queryAggregator';
import { StoreGame } from '../models';

export const createGame = async (data: IGame) => {
  try {
    const game = Game.build(data);
    return await game.save();
  } catch (error) {
    throw error;
  }
};

export const updateGame = async (id: Types.ObjectId, data: Partial<IGame>) => {
  try {
    return (await Game.findByIdAndUpdate(id, data, { new: true })) as unknown as GameDoc;
  } catch (error) {
    throw error;
  }
};

export const findGameById = async (id: Types.ObjectId) => {
  try {
    return (await Game.findById(id)) as GameDoc;
  } catch (error) {
    throw error;
  }
};

export const findGameBySlug = async (slug: string) => {
  try {
    return (await Game.findOne({ slug })) as GameDoc;
  } catch (error) {
    throw error;
  }
};

export const createGameTransaction = async (data: IGameTransaction) => {
  const session = await startSession();
  session.startTransaction();
  try {
    const gameTransaction = GameTransaction.build(data);
    // if (data.adminId) {
    //   await Admin.findByIdAndUpdate(
    //     data.adminId,
    //     { $inc: { totalWon: data.won, totalLost: data.spent } },
    //     { new: true, session },
    //   );
    // }
    const trx = await gameTransaction.save({ session });
    await session.commitTransaction();
    await session.endSession();
    return trx;
  } catch (error) {
    await session.abortTransaction();
    await session.endSession();
    throw error;
  }
};

export const updateActiveGamePlay = async (data: IActiveGamePlay) => {
  try {
    const options = { upsert: true, returnOriginal: false };
    return await ActiveGamePlay.findOneAndUpdate({ playerId: data.playerId }, { $set: data }, options);
  } catch (error) {
    throw error;
  }
};

export const getActiveGamePlay = async (playerId: Types.ObjectId) => {
  try {
    return await ActiveGamePlay.findOne({ playerId });
  } catch (error) {
    throw error;
  }
};

export const getGameById = async (gameId: Types.ObjectId) => {
  try {
    return await Game.findById(gameId);
  } catch (error) {
    throw error;
  }
};

export const createFreeGame = async (data: ISlotFreeBonus) => {
  try {
    return (await SlotFreeBonus.create(data)) as SlotFreeBonusDoc;
  } catch (error) {
    throw error;
  }
};

export const updateFreeGame = async (id: Types.ObjectId, data: Partial<ISlotFreeBonus>) => {
  try {
    return (await SlotFreeBonus.findByIdAndUpdate(id, data, { new: true })) as unknown as SlotFreeBonusDoc;
  } catch (error) {
    throw error;
  }
};

export const getFreeGame = async (freeTransactionId: Types.ObjectId) => {
  try {
    return (await SlotFreeBonus.findById(freeTransactionId)) as SlotFreeBonusDoc;
  } catch (error) {
    throw error;
  }
};

export const listAllGames = async (
  defaultProjection: { [key: string]: number },
  searchText?: string,
  pagination?: PaginationType,
) => {
  try {
    const baseQuery = Game.aggregate([
      {
        $match: {
          ...(searchText && {
            $or: [
              {
                name: { $regex: searchText, $options: 'i' },
              },
              {
                slug: { $regex: searchText, $options: 'i' },
              },
              {
                description: { $regex: searchText, $options: 'i' },
              },
            ],
          }),
        },
      },
      {
        $project: defaultProjection,
      },
    ]);
    if (!pagination) {
      pagination = { offset: 0, limit: 200 };
    }
    return await queryAggregator(Game, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const listAllGamesForPlayer = async (playerId: Types.ObjectId, sort?: Sort[]) => {
  try {
    sort = sort || [{ createdAt: 1 }];

    return await Game.aggregate([
      {
        $lookup: {
          from: 'favourites',
          let: { gameId: '$_id', playerId: playerId },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ['$gameId', '$$gameId'] },
                    { $eq: ['$playerId', '$$playerId'] },
                    { $eq: ['$status', true] },
                  ],
                },
              },
            },
            {
              $project: {
                _id: 0,
                gameId: 1,
                isFavourite: { $literal: true },
              },
            },
          ],
          as: 'favouriteGames',
        },
      },
      {
        $project: {
          _id: 0,
          name: 1,
          gameId: '$_id',
          slug: 1,
          isHot: 1,
          newGame: 1,
          status: 1,
          createdAt: 1,
          order: 1,
          isFavourite: {
            $cond: {
              if: { $gt: [{ $size: '$favouriteGames' }, 0] },
              then: true,
              else: false,
            },
          },
        },
      },
      { $sort: Object.assign({}, ...sort) },
    ]);
  } catch (err) {
    throw err;
  }
};

export const toggleFavoriteGame = async (data: IFavourite) => {
  try {
    return await Favourite.findOneAndUpdate(
      { playerId: data.playerId, gameId: data.gameId },
      { status: data.status },
      { upsert: true, new: true },
    );
  } catch (error) {
    throw error;
  }
};
export const toggleGameStatus = async (id: Types.ObjectId, status: boolean) => {
  try {
    return await Game.findByIdAndUpdate(id, { status }, { new: true });
  } catch (err) {
    throw err;
  }
};

export const toggleHotGame = async (id: Types.ObjectId, isHot: boolean) => {
  try {
    return await Game.findByIdAndUpdate(id, { isHot }, { new: true });
  } catch (err) {
    throw err;
  }
};

export const toggleNewGame = async (id: Types.ObjectId, newGame: boolean) => {
  try {
    return await Game.findByIdAndUpdate(id, { newGame }, { new: true });
  } catch (err) {
    throw err;
  }
};

export const updateGameVersion = async (data: IPlatformVersion) => {
  try {
    return await PlatformVersion.updateMany({}, data, { upsert: true });
  } catch (err) {
    throw err;
  }
};

export const getSpin = async (id: Types.ObjectId, spinType: SpinType) => {
  try {
    return await SpinTime.findOne({ playerId: id, spinType });
  } catch (err) {
    throw err;
  }
};

export const updateSpin = async (data: Partial<ISpinTime>) => {
  try {
    return await SpinTime.findOneAndUpdate({ playerId: data.playerId, spinType: data.spinType }, data, {
      new: true,
      upsert: true,
    });
  } catch (err) {
    throw err;
  }
};

export const getGameVersion = async () => {
  try {
    return await PlatformVersion.findOne({});
  } catch (error) {
    throw error;
  }
};

export const createStoreGame = async (data: IStoreGame[], session?: ClientSession) => {
  try {
    return await StoreGame.insertMany(data, { session });
  } catch (err) {
    throw err;
  }
};

export const listStoreGame = async (filter?: object, pagination?: PaginationType, sort?: Sort[]) => {
  try {
    filter = filter || {};
    sort = sort || [{ 'game.createdAt': -1 }];
    return await StoreGame.aggregate([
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
          preserveNullAndEmptyArrays: false,
        },
      },
      { $match: filter },
      {
        $project: {
          _id: 1,
          gameId: 1,
          storeId: 1,
          status: 1,
          game: {
            _id: 1,
            name: 1,
            slug: 1,
            isHot: 1,
            newGame: 1,
            status: 1,
            description: 1,
            createdAt: 1,
            order: 1,
          },
        },
      },
      { $sort: Object.assign({}, ...sort) },
    ]);
  } catch (err) {
    throw err;
  }
};

export const updateStoreGame = async (gameIds: Types.ObjectId[], status: boolean, storeIds?: Types.ObjectId[]) => {
  try {
    return await StoreGame.updateMany(
      { ...(storeIds && storeIds.length && { storeId: { $in: storeIds } }), gameId: { $in: gameIds } },
      { status },
    );
  } catch (err) {
    throw err;
  }
};

export const getStoreGame = async (storeId: Types.ObjectId, gameId: Types.ObjectId, status: boolean) => {
  try {
    return await StoreGame.findOne({ storeId, gameId });
  } catch (err) {
    throw err;
  }
};

export const createJackpotMachineRecords = async (data: IJackpotMachineRecord) => {
  try {
    const record = JackpotMachineRecord.build(data);
    return await record.save();
  } catch (err) {
    throw err;
  }
};

export const getJackpotMachineRecord = async (playerId: Types.ObjectId) => {
  try {
    return await JackpotMachineRecord.findOne({ playerId }).sort({ createdAt: -1 });
  } catch (err) {
    throw err;
  }
};

export const updateJackpotMachineRecord = async (
  _id: Types.ObjectId,
  playerId: Types.ObjectId,
  session: ClientSession,
) => {
  try {
    return await JackpotMachineRecord.updateMany({ _id, playerId }, { hasTaken: true }, { session });
  } catch (err) {
    throw err;
  }
};
