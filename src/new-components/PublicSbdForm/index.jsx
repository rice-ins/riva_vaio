import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CircularProgress } from '@mui/material';
import { ArrowForwardRounded } from '@mui/icons-material';
import Button from '@src/new-components/Button';
import PublicCaptcha from '@src/new-components/PublicCaptcha';
import { normalizeSbd } from '@src/services/guest';
import { getCaptchaConfig } from '@src/services/publicCaptcha';
import { StyledPublicSbdForm } from './index.style';

// Ô nhập SBD vòng sơ khảo dùng chung cho trang tra cứu và trang đăng ký.
// onSubmit(sbd, captchaToken, { auto }): SBD đã chuẩn hóa (bỏ khoảng trắng,
// viết hoa); captchaToken là '' khi server không bật captcha.
// autoSubmit: tự gửi initialValue một lần khi form sẵn sàng (trang mở kèm
// ?sbd=), sau khi captcha (nếu bật) cấp token; khi đó auto = true.
// error: lỗi gắn với SBD (ví dụ không tìm thấy), hiện ngay dưới ô nhập.
const PublicSbdForm = ({
  id = 'sbd',
  initialValue = '',
  autoSubmit = false,
  loading = false,
  error = '',
  submitLabel,
  hint,
  onSubmit,
}) => {
  const { t } = useTranslation();
  const [value, setValue] = useState(initialValue);
  const [emptyError, setEmptyError] = useState(false);
  // null: đang lấy cấu hình captcha.
  const [captcha, setCaptcha] = useState(null);
  const [token, setToken] = useState('');
  const [captchaError, setCaptchaError] = useState('');
  const captchaRef = useRef(null);
  const autoPending = useRef(autoSubmit && Boolean(initialValue));

  useEffect(() => {
    let cancelled = false;
    getCaptchaConfig().then((config) => {
      if (!cancelled) setCaptcha(config);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const send = (sbd, auto) => {
    onSubmit(sbd, token, { auto });
    // Token chỉ dùng được một lần: lấy token mới cho lần gửi sau.
    if (captchaRef.current) captchaRef.current.reset();
  };

  useEffect(() => {
    if (!autoPending.current || !captcha) return;
    if (captcha.enabled && !token) return;
    autoPending.current = false;
    send(normalizeSbd(initialValue), true);
  }, [captcha, token]);

  let message = error;
  if (emptyError) message = t('pubSbdRequired');
  else if (captchaError) message = t(captchaError);
  const describedBy = message ? `${id}-error` : `${id}-hint`;

  const handleChange = (event) => {
    setValue(event.target.value.toUpperCase());
    if (emptyError) setEmptyError(false);
  };

  const handleToken = (nextToken) => {
    setToken(nextToken);
    if (nextToken) setCaptchaError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (loading || !captcha) return;
    autoPending.current = false;
    const sbd = normalizeSbd(value);
    setValue(sbd);
    if (!sbd) {
      setEmptyError(true);
      return;
    }
    if (captcha.enabled && !token) {
      setCaptchaError('pubCaptchaRequired');
      return;
    }
    send(sbd, false);
  };

  return (
    <StyledPublicSbdForm onSubmit={handleSubmit} noValidate>
      <label className="sbd-label" htmlFor={id}>
        {t('pubSbdLabel')}
      </label>
      <div className="sbd-row">
        <input
          id={id}
          name="sbd"
          className={`sbd-input ${message ? 'sbd-input-error' : ''}`}
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={t('pubSbdPlaceholder')}
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          maxLength={32}
          aria-required="true"
          aria-invalid={message ? 'true' : 'false'}
          aria-describedby={describedBy}
        />
        <Button
          type="submit"
          className="sbd-submit"
          aria-busy={loading}
          endIcon={
            loading ? (
              <CircularProgress size={18} color="inherit" />
            ) : (
              <ArrowForwardRounded />
            )
          }
        >
          {loading ? t('pubChecking') : submitLabel}
        </Button>
      </div>
      {captcha && captcha.enabled && (
        <PublicCaptcha
          ref={captchaRef}
          siteKey={captcha.siteKey}
          onToken={handleToken}
          onError={() => setCaptchaError('pubCaptchaLoadError')}
        />
      )}
      {message ? (
        <p id={`${id}-error`} className="sbd-error" role="alert">
          {message}
        </p>
      ) : (
        <p id={`${id}-hint`} className="sbd-hint">
          {hint || t('pubSbdHint')}
        </p>
      )}
    </StyledPublicSbdForm>
  );
};

export default PublicSbdForm;
