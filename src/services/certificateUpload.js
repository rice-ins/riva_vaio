import { MB } from '@src/utils/adminFile';

const MAX_FILE_SIZE = 10 * MB;
const MAX_FILES_PER_BATCH = 200;
// Giới hạn thêm theo dung lượng để một request không quá nặng.
const MAX_BATCH_SIZE = 150 * MB;

const REJECT_REASON = {
  NOT_PDF: 'notPdf',
  TOO_LARGE: 'tooLarge',
  EMPTY: 'empty',
  DUPLICATE: 'duplicate',
};

// Đuôi .pdf là bắt buộc; MIME có thể trống hoặc là biến thể (application/x-pdf)
// tùy hệ điều hành. Server kiểm tra lại bằng nội dung file (%PDF).
const isPdf = (file) =>
  /\.pdf$/i.test(file.name) && (!file.type || /pdf/i.test(file.type));

// Tên file được server chuẩn hóa như SBD (bỏ khoảng trắng, viết hoa) trước
// khi ghép, nên " t001 .PDF" và "T001.pdf" là cùng một thí sinh.
const nameKey = (file) => file.name.replace(/\s+/g, '').toUpperCase();

// Kiểm tra trước khi gửi: chỉ nhận PDF, mỗi file ≤ 10 MB, không trùng tên
// (tên file là SBD nên hai file trùng tên sẽ ghi đè nhau).
// `existing` là các file đã nằm trong hàng chờ.
const checkCertificateFiles = (files, existing = []) => {
  const seen = new Set(existing.map(nameKey));
  const accepted = [];
  const rejected = [];

  files.forEach((file) => {
    let reason = null;
    if (!isPdf(file)) reason = REJECT_REASON.NOT_PDF;
    else if (file.size === 0) reason = REJECT_REASON.EMPTY;
    else if (file.size > MAX_FILE_SIZE) reason = REJECT_REASON.TOO_LARGE;
    else if (seen.has(nameKey(file))) reason = REJECT_REASON.DUPLICATE;

    if (reason) {
      rejected.push({ fileName: file.name, size: file.size, reason });
    } else {
      seen.add(nameKey(file));
      accepted.push(file);
    }
  });

  return { accepted, rejected };
};

// Chia hàng chờ thành các lô: tối đa 200 file và 150 MB mỗi lô.
const splitIntoBatches = (files) => {
  const batches = [];
  let current = [];
  let currentSize = 0;

  files.forEach((file) => {
    const full =
      current.length >= MAX_FILES_PER_BATCH ||
      (current.length > 0 && currentSize + file.size > MAX_BATCH_SIZE);
    if (full) {
      batches.push(current);
      current = [];
      currentSize = 0;
    }
    current.push(file);
    currentSize += file.size;
  });
  if (current.length) batches.push(current);

  return batches;
};

const totalSize = (files) => files.reduce((sum, file) => sum + file.size, 0);

export {
  MAX_FILE_SIZE,
  MAX_FILES_PER_BATCH,
  REJECT_REASON,
  checkCertificateFiles,
  splitIntoBatches,
  totalSize,
};
