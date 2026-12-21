// Bảng màu theo brand iaio (https://iaio.vn, chế độ sáng, [data-brand=iaio]).
// Tên biến CSS gốc của iaio.vn ghi ở comment để đối chiếu khi brand đổi.
const COLOR = {
  primary: '#F6C146', // --cta: nút hành động chính (Đăng ký tham dự)
  primaryHover: '#F8CD6B',
  primary40: 'rgba(246, 193, 70, 0.40)',
  secondary: '#1090D1', // --secondary, --ring: xanh nhấn, focus
  link: '#0E6FA0', // --link
  success: '#40B050', // --success
  error: '#E01021', // --alert, --destructive
  warning: '#F99C00', // amber-500
  info: '#1090D1',
  light: '#D9D9D9', // --input
  white: '#FFFFFF',
  black: '#000000',
  text: '#333333', // --foreground, --primary
  textSecondary: '#545454', // --muted-foreground
  border: '#E0E0E0', // --border
  background: '#F6F8FB', // nền trang (theme-color chế độ sáng)
  backgroundDefault: '#F2F2F2', // --muted
  accent: '#F0F0F0', // --accent
};

const TRANSPARENT_COLOR = {
  primary: 'rgba(246, 193, 70, 0.20)',
  secondary: 'rgba(16, 144, 209, 0.08)',
  success: 'rgba(64, 176, 80, 0.12)',
  error: 'rgba(224, 16, 33, 0.12)',
  dark: 'rgba(51, 51, 51, 0.04)',
};

export { COLOR, TRANSPARENT_COLOR };
