import { useEffect, useState } from 'react';

// Phôi giấy chứng nhận admin chọn trên máy (kết quả readTemplate). Chỉ giữ
// trong bộ nhớ của tab, không gửi lên server và mất khi tải lại trang. Dùng
// chung giữa trang Chứng chỉ và trang Thí sinh: chọn phôi một lần là tạo
// lại giấy ở trang nào cũng được.
let current = null;
const listeners = new Set();

const setCertificateTemplate = (template) => {
  current = template;
  listeners.forEach((listener) => listener(template));
};

const useCertificateTemplate = () => {
  const [template, setTemplate] = useState(current);

  useEffect(() => {
    listeners.add(setTemplate);
    setTemplate(current);
    return () => {
      listeners.delete(setTemplate);
    };
  }, []);

  return [template, setCertificateTemplate];
};

export default useCertificateTemplate;
