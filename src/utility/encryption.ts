import { sign, SignOptions, verify } from 'jsonwebtoken';
import { HASH_SALT, TOKEN_EXPIRY_TIME } from '../constants/authConstants';
import { UserPayload } from '../types';
import { compareSync, hashSync } from 'bcrypt';

/**
 *
 * @param password plain password
 * @return hashed password
 */
export const hash = (password: string) => hashSync(password, HASH_SALT);

/**
 *
 * @param password plain password
 * @param hashedPassword hashed password
 * @return true/false
 */
export const compare = (password: string, hashedPassword: string) => compareSync(password, hashedPassword);

/**
 *
 * @param user user details
 * @param secret string
 * @param refresh boolean
 * @return Jwt Token
 */
export const jwtSign = (user: UserPayload, refresh = false, secret: string) => {
  const expiryTime = refresh ? '10Days' : '24h';
  const options: SignOptions = { expiresIn: expiryTime };

  if (refresh) {
    return sign(
      {
        _id: user._id,
        id: user._id,
        username: user.username,
        accountType: user.accountType,
        settingId: user.settingId,
        refresh: true,
      },
      secret as string,
      options,
    );
  }

  return sign(
    {
      _id: user._id,
      id: user._id,
      username: user.username,
      accountType: user.accountType,
      settingId: user.settingId,
      refresh: false,
    },
    secret as string,
    options,
  );
};

export const decode = (token: string) => verify(token, process.env.JWT_KEY as string);
