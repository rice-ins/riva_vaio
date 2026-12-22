import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PartnerBar from './PartnerBar';
import Header from './Header';
import Footer from './Footer';
import { StyledPublicLayout } from './index.style';

// Khung chung của các trang công khai: header dính trên cùng, nội dung, footer.
const PublicLayout = ({ children }) => {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();
  const mainRef = useRef(null);
  const isFirstRender = useRef(true);

  // Sang trang khác thì về đầu trang (trừ khi URL trỏ tới một mục cụ thể) và
  // đưa focus vào nội dung chính, để bàn phím / trình đọc màn hình bắt đầu từ
  // trang mới thay vì ở lại link vừa bấm. Lần tải trang đầu giữ nguyên.
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!hash && mainRef.current)
      mainRef.current.focus({ preventScroll: true });
  }, [pathname]);

  const handleSkip = (event) => {
    event.preventDefault();
    if (!mainRef.current) return;
    mainRef.current.focus();
    mainRef.current.scrollIntoView();
  };

  return (
    <StyledPublicLayout>
      <a className="skip-link" href="#main-content" onClick={handleSkip}>
        {t('pubSkipToContent')}
      </a>
      <PartnerBar />
      <Header />
      <main
        id="main-content"
        className="public-main"
        ref={mainRef}
        tabIndex={-1}
      >
        {children}
      </main>
      <Footer />
    </StyledPublicLayout>
  );
};

export default PublicLayout;
