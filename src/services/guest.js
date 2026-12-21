// Nghiệp vụ phía guest: chuẩn hóa SBD, đọc lỗi API, validate form đăng ký.
// Hợp đồng: vaio-api/docs/API.md.
import { API_URL } from '@src/configs';
import { RESOURCE } from '@src/constants';
import { displayDateToIso, todayIso } from '@src/utils/date';

const API_BASE = `${API_URL || ''}/api/v1`;

export const REGISTRATION_STATUS = {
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
  REGISTRATION_CLOSED: 'REGISTRATION_CLOSED',
  NOT_QUALIFIED: 'NOT_QUALIFIED',
  ALREADY_PENDING: 'ALREADY_PENDING',
  ALREADY_APPROVED: 'ALREADY_APPROVED',
  CERTIFICATE_CLOSED: 'CERTIFICATE_CLOSED',
  CERTIFICATE_NOT_FOUND: 'CERTIFICATE_NOT_FOUND',
  CAPTCHA_REQUIRED: 'CAPTCHA_REQUIRED',
  CAPTCHA_INVALID: 'CAPTCHA_INVALID',
  CAPTCHA_UNAVAILABLE: 'CAPTCHA_UNAVAILABLE',
};

// Các trường thí sinh sửa được khi đăng ký, theo thứ tự hiển thị.
export const REGISTRATION_FIELDS = [
  'fullName',
  'dob',
  'grade',
  'school',
  'province',
  'parentName',
  'phone',
  'email',
];

const REQUIRED_FIELDS = [
  'fullName',
  'dob',
  'grade',
  'school',
  'province',
  'parentName',
];

// Độ dài tối đa từng trường, khớp schema `registration` của vaio-api.
export const REGISTRATION_MAX_LENGTH = {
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

// Trả về key i18n của lỗi, hoặc '' khi hợp lệ. Key regErrorTooLong cần tham
// số { max: REGISTRATION_MAX_LENGTH[field] }.
export const validateRegistrationField = (field, rawValue) => {
  const value = (rawValue || '').trim();
  if (REQUIRED_FIELDS.includes(field) && !value) return 'regErrorRequired';
  if (isContactField(field) && isMaskedValue(value)) return '';
  if (value.length > (REGISTRATION_MAX_LENGTH[field] || 200))
    return 'regErrorTooLong';
  if (field === 'dob') {
    const iso = displayDateToIso(value);
    if (!iso) return 'regErrorDobInvalid';
    if (iso > todayIso()) return 'regErrorDobFuture';
  }
  if (field === 'phone' && value && !PHONE_REGEX.test(normalizePhone(value)))
    return 'regErrorPhone';
  if (field === 'email' && value && !EMAIL_REGEX.test(value))
    return 'regErrorEmail';
  return '';
};

export const validateRegistration = (values) =>
  REGISTRATION_FIELDS.reduce((errors, field) => {
    const message = validateRegistrationField(field, values[field]);
    return message ? { ...errors, [field]: message } : errors;
  }, {});

// phone / email do thí sinh nhập mới, '' khi giữ giá trị gốc (để trống hoặc
// vẫn là bản che).
export const getNewContactValue = (field, rawValue) => {
  const value = (rawValue || '').trim();
  if (!value || isMaskedValue(value)) return '';
  return field === 'phone' ? normalizePhone(value) : value;
};

// Giá trị form (dob dạng dd/mm/yyyy) → body của POST /public/registrations.
// phone / email trống thì không gửi: API giữ giá trị gốc của thí sinh.
export const buildRegistrationPayload = (sbd, values) => {
  const payload = {
    sbd,
    fullName: values.fullName.trim(),
    dob: displayDateToIso(values.dob),
    grade: values.grade.trim(),
    school: values.school.trim(),
    province: values.province.trim(),
    parentName: values.parentName.trim(),
  };
  const phone = getNewContactValue('phone', values.phone);
  const email = getNewContactValue('email', values.email);
  if (phone) payload.phone = phone;
  if (email) payload.email = email;
  return payload;
};
