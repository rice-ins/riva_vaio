import { useEffect } from 'react';

// Tiêu đề gốc trong public/index.html, trả lại khi rời trang.
const DEFAULT_TITLE = typeof document !== 'undefined' ? document.title : '';

// Đặt tiêu đề tab trình duyệt (document.title) cho trang đang mở. Không truyền
// title thì giữ tiêu đề gốc.
const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title || DEFAULT_TITLE;
  }, [title]);

  useEffect(
    () => () => {
      document.title = DEFAULT_TITLE;
    },
    [],
  );
};

export default usePageTitle;
