// Nghiệp vụ phía guest: chuẩn hóa SBD, đọc lỗi API, validate form yêu cầu
// chỉnh sửa thông tin.
// Hợp đồng: vaio-api/docs/API.md.
import { API_URL } from '@src/configs';
import { RESOURCE } from '@src/constants';
import { displayDateToIso, isoToDisplayDate, todayIso } from '@src/utils/date';

const API_BASE = `${API_URL || ''}/api/v1`;

export const EDIT_REQUEST_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

export const GUEST_ERROR = {
  NETWORK: 'NETWORK',
  TOO_MANY_REQUESTS: 'TOO_MANY_REQUESTS',
  UNKNOWN: 'UNKNOWN',
  LOOKUP_CLOSED: 'LOOKUP_CLOSED',
  CANDIDATE_NOT_FOUND: 'CANDIDATE_NOT_FOUND',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  NO_CHANGES: 'NO_CHANGES',
  EDIT_REQUEST_PENDING: 'EDIT_REQUEST_PENDING',
  CERTIFICATE_CLOSED: 'CERTIFICATE_CLOSED',
  CERTIFICATE_NOT_FOUND: 'CERTIFICATE_NOT_FOUND',
  CAPTCHA_REQUIRED: 'CAPTCHA_REQUIRED',
  CAPTCHA_INVALID: 'CAPTCHA_INVALID',
  CAPTCHA_UNAVAILABLE: 'CAPTCHA_UNAVAILABLE',
};

// Các trường thí sinh yêu cầu sửa được, theo thứ tự hiển thị.
export const EDIT_FIELDS = [
  'fullName',
  'dob',
  'grade',
  'school',
  'province',
  'parentName',
  'phone',
  'email',
];

// Độ dài tối đa từng trường, khớp schema yêu cầu chỉnh sửa của vaio-api.
export const EDIT_MAX_LENGTH = {
  fullName: 100,
  dob: 10,
  grade: 20,
  school: 200,
  province: 100,
  parentName: 100,
  phone: 20,
  email: 100,
};

// Bản che của API (09•••••567, ng•••@gmail.com) có ký tự "•". Gửi lại bản
// che cũng nghĩa là giữ giá trị gốc, như để trống.
const MASK_CHAR = '•';

export const isMaskedValue = (value) => String(value || '').includes(MASK_CHAR);

// SBD so khớp sau khi bỏ khoảng trắng và viết hoa (cả vòng 1 lẫn vòng 2).
export const normalizeSbd = (value) =>
  String(value || '')
    .replace(/\s+/g, '')
    .toUpperCase();

export const getCertificateUrl = (sbd) =>
  `${API_BASE}${RESOURCE.PUBLIC_CERTIFICATES}/${encodeURIComponent(sbd)}`;

export const getHandbookUrl = () => `${API_BASE}${RESOURCE.PUBLIC_HANDBOOK}`;

// Lỗi axios → { kind, message, errors }. kind là errorCode của API, hoặc
// NETWORK (không có phản hồi), TOO_MANY_REQUESTS (429), UNKNOWN.
export const parseApiError = (error) => {
  const { response } = error || {};
  if (!response) return { kind: GUEST_ERROR.NETWORK, errors: [] };
  const data = response.data || {};
  if (response.status === 429)
    return { kind: GUEST_ERROR.TOO_MANY_REQUESTS, errors: [] };
  return {
    kind: data.errorCode || GUEST_ERROR.UNKNOWN,
    message: data.message,
    errors: Array.isArray(data.errors) ? data.errors : [],
  };
};

const normalizePhone = (value) => (value || '').replace(/[\s.\-()]/g, '');

const PHONE_REGEX = /^(?:\+?84|0)(?:[35789]\d{8}|2\d{9})$/;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const isContactField = (field) => field === 'phone' || field === 'email';

const trimValue = (value) => String(value || '').trim();

// Hồ sơ từ API tra cứu → giá trị ban đầu của form (dob dạng dd/mm/yyyy).
// phone / email để trống: API chỉ trả bản che, trống nghĩa là không đổi.
export const buildEditValues = (candidate) => ({
  fullName: candidate.fullName || '',
  dob: isoToDisplayDate(candidate.dob),
  grade: candidate.grade || '',
  school: candidate.school || '',
  province: candidate.province || '',
  parentName: candidate.parentName || '',
  phone: '',
  email: '',
});

// Trả về key i18n của lỗi, hoặc '' khi hợp lệ. `original` là giá trị ban đầu:
// ô vốn trống được để trống, ô đang có thì không được xóa trắng. Key
// editErrorTooLong cần tham số { max: EDIT_MAX_LENGTH[field] }.
export const validateEditField = (field, rawValue, original) => {
  const value = trimValue(rawValue);
  if (!value) return trimValue(original) ? 'editErrorRequired' : '';
  if (isContactField(field) && isMaskedValue(value)) return '';
  if (value.length > EDIT_MAX_LENGTH[field]) return 'editErrorTooLong';
  if (field === 'dob') {
    const iso = displayDateToIso(value);
    if (!iso) return 'editErrorDobInvalid';
    if (iso > todayIso()) return 'editErrorDobFuture';
  }
  if (field === 'phone' && !PHONE_REGEX.test(normalizePhone(value)))
    return 'editErrorPhone';
  if (field === 'email' && !EMAIL_REGEX.test(value)) return 'editErrorEmail';
  return '';
};

export const validateEdit = (values, originals) =>
  EDIT_FIELDS.reduce((errors, field) => {
    const key = validateEditField(field, values[field], originals[field]);
    return key ? { ...errors, [field]: key } : errors;
  }, {});

// phone / email do thí sinh nhập mới, '' khi không đổi (để trống hoặc vẫn là
// bản che).
const getNewContactValue = (field, rawValue) => {
  const value = trimValue(rawValue);
  if (!value || isMaskedValue(value)) return '';
  return field === 'phone' ? normalizePhone(value) : value;
};

// Các trường đã sửa so với hồ sơ, đúng dạng body của POST
// /public/edit-requests. Object rỗng nghĩa là chưa sửa gì.
export const getEditChanges = (values, originals) =>
  EDIT_FIELDS.reduce((changes, field) => {
    if (isContactField(field)) {
      const next = getNewContactValue(field, values[field]);
      return next ? { ...changes, [field]: next } : changes;
    }
    const toApi = field === 'dob' ? displayDateToIso : trimValue;
    const next = toApi(values[field]);
    return next === toApi(originals[field])
      ? changes
      : { ...changes, [field]: next };
  }, {});
