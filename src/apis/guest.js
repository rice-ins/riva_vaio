// API công khai cho guest. Hợp đồng: vaio-api/docs/API.md, mục "Công khai".
import { RESOURCE } from '@src/constants';
import api from './api';

const getConfig = async () => {
  const response = await api({
    method: 'GET',
    url: RESOURCE.PUBLIC_CONFIG,
  });
  return response;
};

// captchaToken: token Turnstile, bỏ trống khi server không bật captcha.
const lookup = async (sbd, captchaToken) => {
  const response = await api({
    method: 'POST',
    url: RESOURCE.PUBLIC_LOOKUP,
    data: { sbd, captchaToken: captchaToken || undefined },
  });
  return response;
};

const checkRegistration = async (sbd, captchaToken) => {
  const response = await api({
    method: 'POST',
    url: `${RESOURCE.PUBLIC_REGISTRATIONS}/check`,
    data: { sbd, captchaToken: captchaToken || undefined },
  });
  return response;
};

const submitRegistration = async (data) => {
  const response = await api({
    method: 'POST',
    url: RESOURCE.PUBLIC_REGISTRATIONS,
    data,
  });
  return response;
};

// Tải chứng chỉ qua axios (thay vì mở thẳng href) để đọc được lỗi 403
// CERTIFICATE_CLOSED / 404 CERTIFICATE_NOT_FOUND. Trả nguyên response: data là
// Blob, headers có Content-Disposition (tên file gốc).
const downloadCertificate = async (sbd) => {
  const response = await api({
    method: 'GET',
    url: `${RESOURCE.PUBLIC_CERTIFICATES}/${encodeURIComponent(sbd)}`,
    responseType: 'blob',
  });
  return response;
};

export {
  getConfig,
  lookup,
  checkRegistration,
  submitRegistration,
  downloadCertificate,
};
