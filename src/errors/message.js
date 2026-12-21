import { ERROR_CODE } from './code';

export const getMessage = (code) => {
  switch (code) {
    case ERROR_CODE.UNAUTHORIZED:
      return 'unauthorizedError';
    case ERROR_CODE.FORBIDDEN:
      return 'forbiddenError';
    case ERROR_CODE.NOT_FOUND:
      return 'notFoundError';
    case ERROR_CODE.TOO_MANY_REQUESTS:
      return 'tooManyRequestsError';
    case ERROR_CODE.INTERNAL_SERVER_ERROR:
      return 'serverError';
    default:
      return '';
  }
};
