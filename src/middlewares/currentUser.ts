import { NextFunction, Response, Request } from 'express';
import { NotAuthenticatedError } from '../errors/NotAuthenticatedError';
import { decode } from '../utility/encryption';
import { AccountType, UserPayload } from '../types';
import { findAdminById, findPlayerById } from '../repository';
import { Types } from 'mongoose';
import { AdminDoc, PlayerDoc } from '../models';

declare global {
  namespace Express {
    interface Request {
      currentUser: UserPayload;
    }
  }
}
export const currentUser = async <P = any, Q = any, B = any>(
  req: Request<P, any, B, Q>,
  _res: Response,
  next: NextFunction,
) => {
  let token;
  if (req.headers['authorization']) {
    token = req.headers['authorization'];
  }

  if (!token) {
    return next(new NotAuthenticatedError());
  }

  try {
    if (!token.startsWith('Bearer')) {
      return next(new NotAuthenticatedError());
    }

    token = token.split(' ')[1];

    const decoded = decode(token);

    req.currentUser = decoded as UserPayload;
    const accountType = req.currentUser.accountType;
    let user: AdminDoc | PlayerDoc | null;
    const userIdObject = new Types.ObjectId(req.currentUser._id);
    if (accountType !== AccountType.PLAYER) {
      const users = await findAdminById(userIdObject);
      user = users[0];
    } else {
      user = await findPlayerById(userIdObject);
    }
    if (!user || !user.status) {
      return next(new NotAuthenticatedError());
    }
    return next();
  } catch (err) {
    return next(new NotAuthenticatedError());
  }
};
