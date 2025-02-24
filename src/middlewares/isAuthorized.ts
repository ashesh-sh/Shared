import { NextFunction, Request, Response } from 'express';
import { AccountType, NotAuthorizedError } from '../index';

enum RolePowerEnum {
  PRIMARY_ADMIN = 50,
  ADMIN = 40,
  MASTER = 30,
  DISTRIBUTOR = 20,
  SUB_DISTRIBUTOR = 15,
  STORE = 10,
  CASHIER = 5,
  PLAYER = 1,
}

export const isPrimaryAdmin = (req: Request, _res: Response, next: NextFunction) => {
  const accountType = req.currentUser?.accountType!;
  if (accountType != AccountType.PRIMARY_ADMIN) {
    throw new NotAuthorizedError();
  }
  next();
};

export const isAdmin = (req: Request, _res: Response, next: NextFunction) => {
  const accountType = req.currentUser?.accountType!;
  if (accountType != AccountType.ADMIN) {
    throw new NotAuthorizedError();
  }
  next();
};

export const isMaster = (req: Request, _res: Response, next: NextFunction) => {
  const accountType = req.currentUser?.accountType!;
  if (accountType != AccountType.MASTER) {
    throw new NotAuthorizedError();
  }
  next();
};

export const isDistributor = (req: Request, _res: Response, next: NextFunction) => {
  const accountType = req.currentUser?.accountType!;
  if (accountType != AccountType.DISTRIBUTOR) {
    throw new NotAuthorizedError();
  }
  next();
};

export const isSubDistributor = (req: Request, _res: Response, next: NextFunction) => {
  const accountType = req.currentUser?.accountType!;
  if (accountType != AccountType.SUB_DISTRIBUTOR) {
    throw new NotAuthorizedError();
  }
  next();
};

export const isStore = (req: Request, _res: Response, next: NextFunction) => {
  const accountType = req.currentUser?.accountType!;
  if (accountType != AccountType.STORE) {
    throw new NotAuthorizedError();
  }
  next();
};

export const isCashier = (req: Request, _res: Response, next: NextFunction) => {
  const accountType = req.currentUser?.accountType!;
  if (accountType != AccountType.CASHIER) {
    throw new NotAuthorizedError();
  }
  next();
};
