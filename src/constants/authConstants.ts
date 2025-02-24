import { AccountType } from '../types';

export const TOKEN_EXPIRY_TIME = { accessToken: '24h', refreshToken: '10Days' };

export const HASH_SALT = 10;

export const UP_TO_PLAYER = Object.keys(AccountType);

export const UP_TO_STORE =[
  AccountType.PRIMARY_ADMIN,
  AccountType.ADMIN,
  AccountType.MASTER,
  AccountType.DISTRIBUTOR,
  AccountType.SUB_DISTRIBUTOR,
  AccountType.STORE,
];

export const UP_TO_SUBD =[
  AccountType.PRIMARY_ADMIN,
  AccountType.ADMIN,
  AccountType.MASTER,
  AccountType.DISTRIBUTOR,
  AccountType.SUB_DISTRIBUTOR,
];

export const UP_TO_DIST =[
  AccountType.PRIMARY_ADMIN,
  AccountType.ADMIN,
  AccountType.MASTER,
  AccountType.DISTRIBUTOR,
];

export const UP_TO_MASTER =[
  AccountType.PRIMARY_ADMIN,
  AccountType.ADMIN,
  AccountType.MASTER,
];

export const UP_TO_ADMIN =[
  AccountType.PRIMARY_ADMIN,
  AccountType.ADMIN,
];

