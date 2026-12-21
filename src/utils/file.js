// Số byte → chuỗi dễ đọc theo kiểu Việt Nam (dấu phẩy thập phân): '1,2 MB'.
export const formatFileSize = (bytes) => {
  const size = Number(bytes);
  if (!Number.isFinite(size) || size <= 0) return '';
  if (size < 1024) return `${size} B`;
  const units = ['KB', 'MB', 'GB'];
  let value = size / 1024;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  const rounded =
    value >= 100 ? Math.round(value) : Math.round(value * 10) / 10;
  return `${String(rounded).replace('.', ',')} ${units[unitIndex]}`;
};

// Tên file trong header Content-Disposition (ưu tiên filename*=UTF-8''...).
export const getFileNameFromDisposition = (disposition) => {
  if (!disposition) return '';
  const utf8Match = /filename\*\s*=\s*UTF-8''([^;]+)/i.exec(disposition);
  if (utf8Match) {
    try {
      return decodeURIComponent(utf8Match[1].trim());
    } catch (error) {
      return utf8Match[1].trim();
    }
  }
  const match = /filename\s*=\s*"?([^";]+)"?/i.exec(disposition);
  return match ? match[1].trim() : '';
};

// Lưu response của request responseType 'blob' xuống máy. Tên file lấy từ
// Content-Disposition (server đã expose header này), không có thì dùng
// fallbackName.
export const saveBlobResponse = (response, fallbackName) => {
  const headers = response.headers || {};
  const fileName =
    getFileNameFromDisposition(headers['content-disposition']) || fallbackName;
  const url = window.URL.createObjectURL(response.data);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => window.URL.revokeObjectURL(url), 1000);
};
