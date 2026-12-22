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

// Các trường thí sinh yêu cầu sửa được, theo thứ tự hiển thị.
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

export { STATUS, STATUS_TONE, COMPARE_FIELDS };
