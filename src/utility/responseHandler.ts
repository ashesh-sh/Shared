import httpCodes from '../constants/httpCodes';

export default (response: any, statusCode?: number) => ({
    status: 'success',
    statusCode: statusCode || httpCodes.OK,
    data: typeof response === 'object' ? response : { ...response },
});
