import axios from 'axios';
import camelCase from 'camelcase-keys';
import { API_URL } from '@src/configs';
import { ERROR_CODE } from '@src/errors/code';

const axiosClient = axios.create({
  baseURL: `${API_URL}/api/v1`,
  responseType: 'json',
  timeout: 60 * 1000,
});

// Hàm được gọi khi một request CÓ gửi token bị trả 401 (token hết hạn hoặc bị
// thu hồi). Đăng ký ở redux/store.js để tránh import vòng (store → saga → api).
let unauthorizedHandler = null;

const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

const isBlobRequest = (config) => !!config && config.responseType === 'blob';

const hasAuthorization = (config) => {
  const headers = (config && config.headers) || {};
  return !!(headers.Authorization || headers.authorization);
};

// Request tải file (responseType 'blob') khi lỗi vẫn nhận body dạng Blob.
// Đọc lại thành JSON để nơi gọi dùng error.response.data.errorCode / .message
// giống mọi request khác.
const parseBlobError = async (error) => {
  const { response } = error;
  if (!response || !(response.data instanceof Blob)) return;
  try {
    const text = await response.data.text();
    response.data = camelCase(JSON.parse(text), { deep: true });
  } catch (parseError) {
    response.data = {};
  }
};

axiosClient.interceptors.request.use(
  (config) => {
    if (!navigator.onLine)
      return Promise.reject(new Error('No internet connection'));

    return config;
  },
  (error) => Promise.reject(error),
);

axiosClient.interceptors.response.use(
  (response) => {
    // File tải về: trả nguyên response (cần data là Blob và headers để lấy
    // tên file), không đưa qua camelcase-keys.
    if (isBlobRequest(response.config)) return response;
    return camelCase(response.data, { deep: true });
  },
  async (error) => {
    if (isBlobRequest(error.config)) await parseBlobError(error);

    // Chỉ xử lý 401 của request có gửi token: request của guest và request
    // đăng nhập (sai mật khẩu) không mang Authorization nên không bị ảnh hưởng.
    const status = error.response && error.response.status;
    if (
      status === ERROR_CODE.UNAUTHORIZED &&
      hasAuthorization(error.config) &&
      unauthorizedHandler
    ) {
      unauthorizedHandler(error);
    }

    return Promise.reject(error);
  },
);

export { setUnauthorizedHandler };
export default axiosClient;
