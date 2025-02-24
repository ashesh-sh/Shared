import { Types } from 'mongoose';
import { GameAsset } from '../models';
import { IGameAsset } from '../types';

export const createGameAsset = async (data: IGameAsset): Promise<IGameAsset> => {
    try {
        const gameAsset = GameAsset.build(data);
        return await gameAsset.save();
    } catch (error) {
        throw error;
    }
};
export const getAssetByGameId = async (gameId: string): Promise<IGameAsset | null> => {
    try {
        return await GameAsset.findOne({ gameId });
    } catch (error) {
        throw error;
    }
};

export const getAsset = async (data: Partial<IGameAsset>) => {
    try {
        return await GameAsset.findOne(data);
    } catch (error) {
        throw error;
    }
};

export const updateAsset = async (id: Types.ObjectId, data: Partial<IGameAsset>) => {
    try {
        return await GameAsset.findByIdAndUpdate(id, data, { new: true });
    } catch (error) {
        throw error;
    }
};
export const getAssetById = async (id: Types.ObjectId) => {
    try {
        return await GameAsset.findById(id);
    } catch (error) {
        throw error;
    }
};
