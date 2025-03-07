import { IAdmin, AccountType, IAdminTransaction, TransactionType, ITrustedPartner } from './admin.type';
import { IAnnouncement } from './announcement.type';
import { IPlatformVersion, gameVendors } from './platformVersion.type';
import {
  IGame,
  IGameAsset,
  IFavourite,
  GamePlatform,
  IActiveGamePlay,
  IGameTransaction,
  ISlotFreeBonus,
  ISpinTime,
  ISpinWheelRecord,
  Language,
  SpinType,
  IGameResponse,
  IGameRequest,
  IFreeGameRequest,
  IStoreGame,
  DevelopmentStatus,
  IJackpotMachineRecord,
} from './game.type';

import { IChatMessage } from './chat.type';

import {
  IPlayer,
  IPlayerTransaction,
  IPlayerRecharge,
  IPlayerRedeem,
  IPlayerLoginLog,
  PlayerRegSource,
  TransactionStatus,
  ICryptoTransaction,
  IPlayerXp,
  PlayerXpSources,
  PlayerXpStatus,
} from './player.type';
import { ISetting } from './setting.type';
import { UserPayload } from './user.type';
import { IOtp } from './otp.type';
import {
  IWallet,
  IPlayerWalletTransaction,
  IAdminWalletTransaction,
  WalletUserType,
  WalletTransactionStatus,
} from './wallet.type';
import { PaginationType, DateRangeType, FiltersType, Sort, FilterType } from './queryBuilder.type';

// Export it
export {
  IAdmin,
  AccountType,
  IAdminTransaction,
  TransactionType,
  IAnnouncement,
  IFavourite,
  IPlatformVersion,
  IGame,
  IGameAsset,
  IWallet,
  IPlayerWalletTransaction,
  IAdminWalletTransaction,
  WalletTransactionStatus,
  WalletUserType,
  GamePlatform,
  IActiveGamePlay,
  IGameTransaction,
  ISlotFreeBonus,
  ISpinTime,
  ISpinWheelRecord,
  Language,
  SpinType,
  IPlayer,
  IPlayerTransaction,
  ISetting,
  IGameRequest,
  IFreeGameRequest,
  IGameResponse,
  UserPayload,
  IPlayerRecharge,
  IPlayerRedeem,
  PaginationType,
  DateRangeType,
  FiltersType,
  Sort,
  FilterType,
  IChatMessage,
  IStoreGame,
  IOtp,
  DevelopmentStatus,
  IJackpotMachineRecord,
  IPlayerLoginLog,
  gameVendors,
  PlayerRegSource,
  TransactionStatus,
  ICryptoTransaction,
  ITrustedPartner,
  IPlayerXp,
  PlayerXpSources,
  PlayerXpStatus,
};
