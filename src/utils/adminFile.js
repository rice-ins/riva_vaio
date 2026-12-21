// Helper file của trang admin (trang công khai dùng utils/file.js).
const KB = 1024;
const MB = 1024 * KB;

const formatFileSize = (bytes) => {
  if (bytes === null || bytes === undefined || Number.isNaN(Number(bytes)))
    return '';
  if (bytes < KB) return `${bytes} B`;
  if (bytes < MB) return `${(bytes / KB).toFixed(bytes < 10 * KB ? 1 : 0)} KB`;
  return `${(bytes / MB).toFixed(1)} MB`;
};

// Lấy tên file từ header Content-Disposition (ưu tiên filename*=UTF-8''...).
const getFileNameFromDisposition = (disposition) => {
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

// Lưu một Blob xuống máy người dùng.
const saveBlob = (blob, fileName) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => window.URL.revokeObjectURL(url), 1000);
};

// Lưu response của một request responseType 'blob'. Tên file lấy từ header
// nếu server cho đọc (CORS expose), không thì dùng fallbackName.
const saveBlobResponse = (response, fallbackName) => {
  const headers = response.headers || {};
  const fileName =
    getFileNameFromDisposition(headers['content-disposition']) || fallbackName;
  saveBlob(response.data, fileName);
};

export {
  KB,
  MB,
  formatFileSize,
  getFileNameFromDisposition,
  saveBlob,
  saveBlobResponse,
};
