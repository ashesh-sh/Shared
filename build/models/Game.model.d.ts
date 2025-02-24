import { Document, Model, Types } from 'mongoose';
import { IGame } from '../types';
import { DevelopmentStatus } from '../types';
export interface GameDoc extends Document {
    _id: Types.ObjectId;
    name: string;
    description?: string;
    played?: number;
    slug: string;
    isHot?: boolean;
    newGame?: boolean;
    status?: boolean;
    isDeleted?: boolean;
    multiplierWeightsJSON: {
        [key: string]: number;
    };
    order?: number;
    developmentStatus?: DevelopmentStatus;
    createdBy?: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}
interface GameModel extends Model<GameDoc> {
    build(attrs: IGame): GameDoc;
}
declare const Game: GameModel;
export { Game };
