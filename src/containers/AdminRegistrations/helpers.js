const STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

const STATUS_TONE = {
  [STATUS.PENDING]: 'warning',
  [STATUS.APPROVED]: 'success',
  [STATUS.REJECTED]: 'error',
};

// Các trường thí sinh được sửa khi đăng ký, theo thứ tự hiển thị.
const COMPARE_FIELDS = [
  { name: 'fullName', label: 'adminFieldFullName' },
  { name: 'dob', label: 'adminFieldDob', date: true },
  { name: 'grade', label: 'adminFieldGrade' },
  { name: 'school', label: 'adminFieldSchool' },
  { name: 'province', label: 'adminFieldProvince' },
  { name: 'parentName', label: 'adminFieldParentName' },
  { name: 'phone', label: 'adminFieldPhone' },
  { name: 'email', label: 'adminFieldEmail' },
];

// Thời điểm thí sinh gửi. Đăng ký bị từ chối được gửi lại trên cùng bản ghi,
// nên với đăng ký đang chờ, lần gửi gần nhất là `updatedAt`.
const getSubmittedAt = (registration) =>
  registration.status === STATUS.PENDING
    ? registration.updatedAt || registration.createdAt
    : registration.createdAt;

export { STATUS, STATUS_TONE, COMPARE_FIELDS, getSubmittedAt };
