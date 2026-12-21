const pad = (value) => String(value).padStart(2, '0');

// 'YYYY-MM-DD' (hoặc ISO đầy đủ) → 'dd/mm/yyyy'. Giá trị lạ trả về ''.
export const isoToDisplayDate = (iso) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  return match ? `${match[3]}/${match[2]}/${match[1]}` : '';
};

// 'dd/mm/yyyy' → 'YYYY-MM-DD'. Trả về null khi không phải một ngày có thật.
export const displayDateToIso = (text) => {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec((text || '').trim());
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  const isReal =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;
  return isReal ? `${year}-${pad(month)}-${pad(day)}` : null;
};

export const todayIso = () => {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
    now.getDate(),
  )}`;
};

const DATE_PART_MAX = [2, 2, 4];

// Chuẩn hóa ô ngày khi đang gõ, dạng dd/mm/yyyy. Gõ liền chữ số thì tự chèn
// "/" khi ngày (hoặc tháng) đã đủ 2 số (01022010 → 01/02/2010); tự gõ "/" thì
// được ngày/tháng một chữ số (5/9/2010). Chỉ chèn "/" khi đã có chữ số tiếp
// theo, nên phím xóa lùi vẫn xóa được dấu "/".
export const maskDateInput = (raw) => {
  const parts = ['', '', ''];
  let index = 0;
  (raw || '').split('').forEach((char) => {
    if (char === '/') {
      if (parts[index] && index < 2) index += 1;
      return;
    }
    if (!/\d/.test(char)) return;
    if (parts[index].length >= DATE_PART_MAX[index]) {
      if (index >= 2) return;
      index += 1;
    }
    parts[index] += char;
  });
  return parts.slice(0, index + 1).join('/');
};

// Thời điểm ISO 8601 → 'dd/mm/yyyy HH:mm' theo giờ máy người dùng.
export const isoToDisplayDateTime = (iso) => {
  const date = new Date(iso);
  if (!iso || Number.isNaN(date.getTime())) return '';
  return `${pad(date.getDate())}/${pad(
    date.getMonth() + 1,
  )}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
};
