// Helper ngày giờ của trang admin (trang công khai dùng utils/date.js).
const pad = (value) => String(value).padStart(2, '0');

// 'YYYY-MM-DD' (hoặc ISO) → 'dd/mm/yyyy'. Chuỗi chỉ có ngày được cắt trực tiếp
// để không lệch ngày theo múi giờ.
const formatDate = (value) => {
  if (!value) return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
  if (match) return `${match[3]}/${match[2]}/${match[1]}`;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return `${pad(date.getDate())}/${pad(
    date.getMonth() + 1,
  )}/${date.getFullYear()}`;
};

// ISO 8601 → 'dd/mm/yyyy HH:mm' theo giờ máy người dùng.
const formatDateTime = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return `${formatDate(date)} ${pad(date.getHours())}:${pad(
    date.getMinutes(),
  )}`;
};

// 'dd/mm/yyyy' → 'YYYY-MM-DD'. Trả null khi không phải ngày hợp lệ.
const parseDisplayDate = (text) => {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(text).trim());
  if (!match) return null;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  const valid =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;
  if (!valid) return null;

  return `${year}-${pad(month)}-${pad(day)}`;
};

export { formatDate, formatDateTime, parseDisplayDate };
