import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import { useTranslation } from 'react-i18next';
import { StyledPublicCaptcha } from './index.style';

const SCRIPT_URL =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let scriptPromise = null;

// Nạp script Cloudflare Turnstile một lần cho cả trang.
const loadTurnstile = () => {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = SCRIPT_URL;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(window.turnstile);
      script.onerror = () => {
        scriptPromise = null;
        script.remove();
        reject(new Error('Cannot load captcha script'));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
};

// Ô xác minh Cloudflare Turnstile. onToken nhận token mới, hoặc '' khi token
// hết hạn / bị đặt lại. Token chỉ dùng được một lần: gọi ref.reset() sau mỗi
// lần gửi để lấy token mới.
const PublicCaptcha = forwardRef(({ siteKey, onToken, onError }, ref) => {
  const { i18n } = useTranslation();
  const containerRef = useRef(null);
  const widgetId = useRef(null);
  const handlers = useRef({ onToken, onError });
  handlers.current = { onToken, onError };

  useImperativeHandle(ref, () => ({
    reset: () => {
      handlers.current.onToken('');
      if (window.turnstile && widgetId.current !== null)
        window.turnstile.reset(widgetId.current);
    },
  }));

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !containerRef.current) return;
        widgetId.current = turnstile.render(containerRef.current, {
          sitekey: siteKey,
          language: i18n.language,
          callback: (token) => handlers.current.onToken(token),
          'expired-callback': () => handlers.current.onToken(''),
          'error-callback': () => {
            handlers.current.onToken('');
            if (handlers.current.onError) handlers.current.onError();
          },
        });
      })
      .catch(() => {
        if (!cancelled && handlers.current.onError) handlers.current.onError();
      });

    return () => {
      cancelled = true;
      if (window.turnstile && widgetId.current !== null) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [siteKey]);

  return <StyledPublicCaptcha ref={containerRef} />;
});

export default PublicCaptcha;
