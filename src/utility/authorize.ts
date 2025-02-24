import { UserPayload } from '../types';
import { NotAuthorizedError } from '../errors/NotAuthorizedError';

export const authorize = async (user: UserPayload, authorizedRoles: string[]) => {
    try {
        // Check if the user has any of the authorized roles
        const hasAuthorizedRole = authorizedRoles.includes(user.accountType);
        if (!hasAuthorizedRole) {
            throw new NotAuthorizedError();
        }
        // If the user has an authorized role, return true
        return true;
    } catch (err) {
        throw err;
    }
};

