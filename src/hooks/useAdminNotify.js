import { useCallback, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import actions from '@src/redux/actions';
import { ERROR_CODE } from '@src/errors/code';
import { getApiError } from '@src/utils/apiError';

// Thông báo cho trang admin. Lỗi: ưu tiên `message` tiếng Việt của server,
// không có thì dùng key i18n dự phòng.
const useAdminNotify = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  // Trả về chuỗi đã dịch để hiển thị ngay trong trang (Alert, dialog).
  const getErrorText = useCallback(
    (error, fallbackKey = 'adminErrorGeneric') => {
      const { message, network, status } = getApiError(error);
      if (message) return message;
      if (network) return t('adminErrorNetwork');
      if (status === ERROR_CODE.TOO_MANY_REQUESTS)
        return t('tooManyRequestsError');
      return t(fallbackKey);
    },
    [t],
  );

  const notifyError = useCallback(
    (error, fallbackKey) => {
      // 401: api.js đã đăng xuất và báo "phiên đăng nhập hết hạn".
      if (getApiError(error).status === ERROR_CODE.UNAUTHORIZED) return;
      dispatch(
        actions.noti.push({
          severity: 'error',
          message: getErrorText(error, fallbackKey),
        }),
      );
    },
    [dispatch, getErrorText],
  );

  const notify = useCallback(
    (severity, message, value) =>
      dispatch(actions.noti.push({ severity, message, value })),
    [dispatch],
  );

  return useMemo(
    () => ({ getErrorText, notifyError, notify }),
    [getErrorText, notifyError, notify],
  );
};

export default useAdminNotify;
