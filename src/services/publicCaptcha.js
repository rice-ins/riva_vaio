// Cấu hình captcha của trang công khai, lấy từ GET /public/config (trường
// `captcha: { enabled, siteKey }`). Chỉ gọi API một lần cho cả phiên.
import apis from '@src/apis';

const DISABLED = { enabled: false, siteKey: '' };

let configPromise = null;

// Không lấy được cấu hình thì coi như không có captcha: nếu server đang bật,
// nó sẽ từ chối và trang hiện lỗi xác minh. Lần sau vẫn thử lấy lại.
export const getCaptchaConfig = () => {
  if (!configPromise) {
    configPromise = apis.guest
      .getConfig()
      .then(({ result }) => {
        const { enabled, siteKey } = (result && result.captcha) || {};
        return enabled && siteKey ? { enabled: true, siteKey } : DISABLED;
      })
      .catch(() => {
        configPromise = null;
        return DISABLED;
      });
  }
  return configPromise;
};
