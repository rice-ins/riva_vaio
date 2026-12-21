import React, { useEffect, useRef, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import queryString from 'query-string';
import { CheckRounded } from '@mui/icons-material';
import apis from '@src/apis';
import ROUTE from '@src/constants/route';
import PublicPageHeader from '@src/new-components/PublicPageHeader';
import PublicSbdForm from '@src/new-components/PublicSbdForm';
import PublicNotice from '@src/new-components/PublicNotice';
import {
  GUEST_ERROR,
  REGISTRATION_FIELDS,
  REGISTRATION_MAX_LENGTH,
  REGISTRATION_STATUS,
  buildRegistrationPayload,
  normalizeSbd,
  parseApiError,
  validateRegistration,
  validateRegistrationField,
} from '@src/services/guest';
import { isoToDisplayDate, maskDateInput } from '@src/utils/date';
import usePageTitle from '@src/hooks/usePageTitle';
import RegistrationForm from './RegistrationForm';
import RegistrationConfirm from './RegistrationConfirm';
import RegistrationStatus, { STATUS_KIND } from './RegistrationStatus';
import { StyledRegistration } from './index.style';

const STEP = { SBD: 'sbd', FORM: 'form', CONFIRM: 'confirm', STATUS: 'status' };

const STEP_ORDER = [STEP.SBD, STEP.FORM, STEP.CONFIRM];

const STEP_LABEL = {
  [STEP.SBD]: 'regStepSbd',
  [STEP.FORM]: 'regStepForm',
  [STEP.CONFIRM]: 'regStepConfirm',
};

const ERROR_TITLE = {
  [GUEST_ERROR.TOO_MANY_REQUESTS]: 'pubErrorTooManyTitle',
  [GUEST_ERROR.NETWORK]: 'pubErrorNetworkTitle',
  [GUEST_ERROR.CAPTCHA_REQUIRED]: 'pubErrorCaptchaTitle',
  [GUEST_ERROR.CAPTCHA_INVALID]: 'pubErrorCaptchaTitle',
  [GUEST_ERROR.CAPTCHA_UNAVAILABLE]: 'pubErrorCaptchaTitle',
};

const ERROR_TEXT = {
  [GUEST_ERROR.TOO_MANY_REQUESTS]: 'pubErrorTooManyText',
  [GUEST_ERROR.NETWORK]: 'pubErrorNetworkText',
  [GUEST_ERROR.CAPTCHA_REQUIRED]: 'pubErrorCaptchaText',
  [GUEST_ERROR.CAPTCHA_INVALID]: 'pubErrorCaptchaText',
  [GUEST_ERROR.CAPTCHA_UNAVAILABLE]: 'pubErrorCaptchaUnavailableText',
};

// Lỗi khi gửi mà trạng thái thật nằm ở server: kiểm tra lại để hiện đúng màn.
const RECHECK_ERRORS = [
  GUEST_ERROR.ALREADY_PENDING,
  GUEST_ERROR.ALREADY_APPROVED,
  GUEST_ERROR.NOT_QUALIFIED,
  GUEST_ERROR.REGISTRATION_CLOSED,
];

const isRejected = (registration) =>
  Boolean(registration) && registration.status === REGISTRATION_STATUS.REJECTED;

// Điền sẵn từ lần đăng ký bị từ chối (nếu có), không thì từ hồ sơ vòng sơ khảo.
// phone / email để trống: API chỉ trả bản che, trống nghĩa là giữ giá trị gốc.
const buildInitialValues = ({ candidate, registration }) => {
  const source = isRejected(registration) ? registration : candidate;
  return {
    fullName: source.fullName || '',
    dob: isoToDisplayDate(source.dob),
    grade: source.grade || '',
    school: source.school || '',
    province: source.province || '',
    parentName: source.parentName || '',
    phone: '',
    email: '',
  };
};

const Registration = () => {
  const { t } = useTranslation();
  usePageTitle(t('pubDocTitle', { page: t('regTitle') }));
  const history = useHistory();
  const location = useLocation();
  const [initialSbd] = useState(() =>
    normalizeSbd(queryString.parse(location.search).sbd),
  );

  const [step, setStep] = useState(STEP.SBD);
  const [sbd, setSbd] = useState(initialSbd);
  const [check, setCheck] = useState(null);
  const [statusKind, setStatusKind] = useState(null);
  const [checking, setChecking] = useState(false);
  const [checkError, setCheckError] = useState(null);
  const [values, setValues] = useState(null);
  const [errors, setErrors] = useState({});
  const [otherErrors, setOtherErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [formKey, setFormKey] = useState(0);

  const requestId = useRef(0);
  const headingRef = useRef(null);
  const isFirstStep = useRef(true);
  // Trường cần focus sau khi server trả lỗi validate (thay cho tiêu đề).
  const pendingFieldFocus = useRef(null);

  // Đổi bước thì đưa focus về tiêu đề của bước mới (bỏ qua lần render đầu).
  // Quay lại form vì server báo lỗi thì focus thẳng vào trường lỗi đầu tiên.
  useEffect(() => {
    if (isFirstStep.current) {
      isFirstStep.current = false;
      return;
    }
    const field = pendingFieldFocus.current;
    pendingFieldFocus.current = null;
    const fieldInput = field && document.getElementById(`reg-${field}`);
    if (fieldInput) {
      fieldInput.focus();
      return;
    }
    if (!headingRef.current) return;
    headingRef.current.focus({ preventScroll: true });
    const { top } = headingRef.current.getBoundingClientRect();
    if (top < 96 || top > window.innerHeight * 0.6)
      window.scrollTo(0, window.scrollY + top - 104);
  }, [step, statusKind]);

  const applyCheck = (result) => {
    setCheck(result);
    setErrors({});
    setOtherErrors([]);
    setSubmitError(null);
    if (result.eligible) {
      setValues(buildInitialValues(result));
      setStatusKind(null);
      setStep(STEP.FORM);
      return;
    }
    setStatusKind(result.reason || STATUS_KIND.UNAVAILABLE);
    setStep(STEP.STATUS);
  };

  const runCheck = async (nextSbd, captchaToken) => {
    requestId.current += 1;
    const currentId = requestId.current;
    setSbd(nextSbd);
    setChecking(true);
    setCheckError(null);
    try {
      const response = await apis.guest.checkRegistration(
        nextSbd,
        captchaToken,
      );
      if (currentId !== requestId.current) return;
      applyCheck(response.result);
    } catch (error) {
      if (currentId !== requestId.current) return;
      setCheckError(parseApiError(error));
      setStep(STEP.SBD);
    } finally {
      if (currentId === requestId.current) setChecking(false);
    }
  };

  // Kiểm tra từ ?sbd= do PublicSbdForm tự gửi (autoSubmit) sau khi có captcha.
  useEffect(
    () => () => {
      // Bỏ qua phản hồi về sau khi đã rời trang.
      requestId.current += 1;
    },
    [],
  );

  const handleSbdSubmit = (nextSbd, captchaToken) => {
    history.replace({
      pathname: ROUTE.REGISTRATION,
      search: `?sbd=${encodeURIComponent(nextSbd)}`,
    });
    runCheck(nextSbd, captchaToken);
  };

  const handleReset = () => {
    requestId.current += 1;
    history.replace({ pathname: ROUTE.REGISTRATION });
    setSbd('');
    setCheck(null);
    setStatusKind(null);
    setCheckError(null);
    setChecking(false);
    setFormKey((key) => key + 1);
    setStep(STEP.SBD);
  };

  const handleFieldChange = (field, rawValue) => {
    const value = field === 'dob' ? maskDateInput(rawValue) : rawValue;
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: '' }));
  };

  const translateFieldError = (field, key) =>
    key ? t(key, { max: REGISTRATION_MAX_LENGTH[field] }) : '';

  const handleFieldBlur = (field) => {
    const key = validateRegistrationField(field, values[field]);
    setErrors((current) => ({
      ...current,
      [field]: translateFieldError(field, key),
    }));
  };

  // Trả về tên trường lỗi đầu tiên (để form đưa focus tới), hoặc null.
  const handleFormSubmit = () => {
    const keys = validateRegistration(values);
    const nextErrors = Object.keys(keys).reduce(
      (result, field) => ({
        ...result,
        [field]: translateFieldError(field, keys[field]),
      }),
      {},
    );
    setErrors(nextErrors);
    setOtherErrors([]);
    const firstInvalid = REGISTRATION_FIELDS.find((field) => nextErrors[field]);
    if (firstInvalid) return firstInvalid;
    setSubmitError(null);
    setStep(STEP.CONFIRM);
    return null;
  };

  const handleConfirm = async () => {
    if (submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      await apis.guest.submitRegistration(
        buildRegistrationPayload(sbd, values),
      );
      // Màn hoàn tất hiện họ tên vừa gửi, không dùng lại lần đăng ký cũ.
      setCheck((current) => ({
        ...current,
        registration: null,
        candidate: { ...current.candidate, fullName: values.fullName.trim() },
      }));
      setStatusKind(STATUS_KIND.SUBMITTED);
      setStep(STEP.STATUS);
    } catch (error) {
      const parsed = parseApiError(error);
      if (parsed.kind === GUEST_ERROR.VALIDATION_ERROR) {
        const fieldErrors = {};
        const rest = [];
        parsed.errors.forEach((item) => {
          if (REGISTRATION_FIELDS.includes(item.field))
            fieldErrors[item.field] = item.message;
          else if (item.message) rest.push(item.message);
        });
        if (!Object.keys(fieldErrors).length && !rest.length)
          rest.push(parsed.message || t('pubErrorUnknownText'));
        pendingFieldFocus.current =
          REGISTRATION_FIELDS.find((field) => fieldErrors[field]) || null;
        setErrors(fieldErrors);
        setOtherErrors(rest);
        setStep(STEP.FORM);
      } else if (RECHECK_ERRORS.includes(parsed.kind)) {
        await runCheck(sbd);
      } else {
        setSubmitError(parsed);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const notFound =
    checkError && checkError.kind === GUEST_ERROR.CANDIDATE_NOT_FOUND;
  const submitted = statusKind === STATUS_KIND.SUBMITTED;
  const currentIndex = submitted ? STEP_ORDER.length : STEP_ORDER.indexOf(step);
  const showSteps = step !== STEP.STATUS || submitted;

  const renderErrorNotice = (error) => (
    <PublicNotice
      tone="error"
      role="alert"
      className="reg-notice"
      title={t(ERROR_TITLE[error.kind] || 'pubErrorUnknownTitle')}
    >
      <p>
        {error.kind === GUEST_ERROR.CANDIDATE_NOT_FOUND
          ? t('pubErrorNotFound', { sbd })
          : t(ERROR_TEXT[error.kind] || 'pubErrorUnknownText')}
      </p>
    </PublicNotice>
  );

  return (
    <StyledRegistration>
      <PublicPageHeader
        eyebrow={t('regEyebrow')}
        title={t('regTitle')}
        description={t('regDescription')}
      />

      <div className="reg-container">
        {showSteps && (
          <ol className="reg-steps" aria-label={t('regStepsLabel')}>
            {STEP_ORDER.map((item, index) => {
              const done = index < currentIndex;
              const current = index === currentIndex;
              return (
                <li
                  key={item}
                  className={`reg-step ${done ? 'reg-step-done' : ''} ${
                    current ? 'reg-step-current' : ''
                  }`}
                  aria-current={current ? 'step' : undefined}
                >
                  <span className="reg-step-index" aria-hidden="true">
                    {done ? <CheckRounded /> : index + 1}
                  </span>
                  <span className="reg-step-label">{t(STEP_LABEL[item])}</span>
                </li>
              );
            })}
          </ol>
        )}

        <div className="reg-card" aria-busy={checking || submitting}>
          {step === STEP.SBD && (
            <>
              <h2 className="reg-heading" ref={headingRef} tabIndex={-1}>
                {t('regSbdHeading')}
              </h2>
              <p className="reg-text">{t('regSbdText')}</p>
              <div className="reg-sbd-form">
                <PublicSbdForm
                  key={formKey}
                  id="reg-sbd"
                  initialValue={sbd}
                  autoSubmit={formKey === 0}
                  loading={checking}
                  error={notFound ? t('pubErrorNotFound', { sbd }) : ''}
                  submitLabel={t('regSbdSubmit')}
                  onSubmit={handleSbdSubmit}
                />
              </div>
              {checkError && !notFound && renderErrorNotice(checkError)}
              <PublicNotice
                tone="info"
                className="reg-notice"
                title={t('regNewSbdTitle')}
              >
                <p>{t('regNewSbdText')}</p>
              </PublicNotice>
            </>
          )}

          {step === STEP.FORM && check && (
            <RegistrationForm
              headingRef={headingRef}
              sbd={sbd}
              candidate={check.candidate}
              rejected={isRejected(check.registration)}
              rejectReason={
                check.registration && check.registration.rejectReason
              }
              values={values}
              errors={errors}
              otherErrors={otherErrors}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              onSubmit={handleFormSubmit}
              onReset={handleReset}
            />
          )}

          {step === STEP.CONFIRM && check && (
            <RegistrationConfirm
              headingRef={headingRef}
              sbd={sbd}
              candidate={check.candidate}
              values={values}
              submitting={submitting}
              errorNotice={submitError && renderErrorNotice(submitError)}
              onBack={() => setStep(STEP.FORM)}
              onConfirm={handleConfirm}
            />
          )}

          {step === STEP.STATUS && (
            <RegistrationStatus
              headingRef={headingRef}
              kind={statusKind}
              sbd={sbd}
              check={check}
              onReset={handleReset}
            />
          )}
        </div>
      </div>
    </StyledRegistration>
  );
};

export default Registration;
