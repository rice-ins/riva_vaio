import { styled, alpha } from '@mui/material/styles';
import { COLOR, TRANSPARENT_COLOR } from '@src/styles/color';
import {
  BORDER_RADIUS,
  BREAKPOINTS,
  BUTTON_RADIUS,
  HEADING_FONT_FAMILY,
} from '@src/styles/config';
import {
  PUBLIC_CARD_RADIUS,
  PUBLIC_CONTAINER,
  PUBLIC_HEADING,
  PUBLIC_SOFT_SHADOW,
} from '@src/new-components/publicStyle';

export const StyledLookup = styled('div')`
  .lookup-container {
    ${PUBLIC_CONTAINER}
    max-width: 840px;
    padding-top: 28px;
  }

  .lookup-card {
    padding: 22px 20px;
    border: 1px solid ${COLOR.border};
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.white};
    box-shadow: ${PUBLIC_SOFT_SHADOW};
  }

  /* Giữ sẵn chiều cao để kết quả hiện ra không đẩy footer nhảy lên xuống. */
  .lookup-result {
    min-height: 420px;
    margin-top: 20px;
  }

  .lookup-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  .lookup-idle {
    padding: 24px 20px;
    border: 1.5px dashed ${COLOR.light};
    border-radius: ${PUBLIC_CARD_RADIUS};
  }

  .lookup-idle-title {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
  }

  .lookup-idle-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 14px 0 0;
    padding: 0;
    list-style: none;
  }

  .lookup-idle-list li {
    position: relative;
    padding-left: 24px;
    font-size: 15px;
    line-height: 1.6;
    color: ${COLOR.textSecondary};
  }

  .lookup-idle-list li::before {
    content: '';
    position: absolute;
    top: 8px;
    left: 2px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: ${COLOR.primary};
  }

  .lookup-skeleton {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 24px 20px;
    border: 1px solid ${COLOR.border};
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.white};
  }

  .lookup-skeleton-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin: 8px 0;
  }

  .lookup-skeleton .MuiSkeleton-rectangular {
    border-radius: ${BORDER_RADIUS};
  }

  /* ---------- Thẻ kết quả ---------- */

  .result-card {
    border: 1px solid ${COLOR.border};
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.white};
    box-shadow: ${PUBLIC_SOFT_SHADOW};
    overflow: hidden;
    animation: lookup-appear 0.25s ease-out both;
  }

  @keyframes lookup-appear {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .result-head {
    padding: 24px 20px 22px;
    border-bottom: 1px solid ${COLOR.border};
    background: linear-gradient(
      135deg,
      ${TRANSPARENT_COLOR.secondary} 0%,
      ${alpha(COLOR.white, 0)} 70%
    );
  }

  .result-head-label {
    margin: 0;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${COLOR.link};
  }

  .result-name {
    ${PUBLIC_HEADING}
    margin-top: 6px;
    font-size: clamp(26px, 6vw, 34px);
    line-height: 1.2;
    overflow-wrap: anywhere;
  }

  .result-name:focus {
    outline: none;
  }

  .result-sbd {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin: 12px 0 0;
    padding: 4px 14px;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${COLOR.text};
    color: ${COLOR.white};
    font-size: 14px;
  }

  .result-sbd strong {
    font-size: 16px;
    letter-spacing: 0.06em;
    font-variant-numeric: tabular-nums;
  }

  .result-section {
    padding: 22px 20px;
  }

  .result-section + .result-section {
    border-top: 1px solid ${COLOR.border};
  }

  .result-section-title {
    margin: 0 0 12px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${COLOR.textSecondary};
  }

  .result-row {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 16px;
    border-radius: ${BORDER_RADIUS};
    border: 1px solid ${COLOR.border};
  }

  .result-row-icon {
    flex-shrink: 0;
    font-size: 28px;
    color: ${COLOR.textSecondary};
  }

  .result-row-body {
    flex: 1;
    min-width: 0;
  }

  .result-row-title {
    margin: 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 20px;
    font-weight: 700;
    line-height: 1.3;
  }

  .result-row-text {
    margin: 4px 0 0;
    font-size: 15px;
    line-height: 1.6;
    color: ${COLOR.textSecondary};
  }

  .result-row-action {
    margin-top: 14px;
  }

  .result-download-error {
    margin-top: 14px;
  }

  .result-row-success {
    border-color: ${alpha(COLOR.success, 0.5)};
    background-color: ${TRANSPARENT_COLOR.success};
  }

  .result-row-success .result-row-icon {
    color: ${COLOR.success};
  }

  .result-row-success .result-row-text {
    color: ${COLOR.text};
  }

  .result-row-neutral,
  .result-row-pending {
    background-color: ${COLOR.background};
  }

  .result-row-neutral .result-row-icon,
  .result-row-pending .result-row-icon {
    color: ${COLOR.link};
  }

  .result-sbd2 {
    margin-top: 16px;
  }

  /* ---------- Yêu cầu chỉnh sửa thông tin ---------- */

  .edit-request {
    margin-top: 20px;
  }

  .edit-prompt {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .edit-prompt-text {
    margin: 0;
    font-size: 15px;
    line-height: 1.6;
    color: ${COLOR.textSecondary};
  }

  .edit-form {
    padding-top: 20px;
    border-top: 1px solid ${COLOR.border};
  }

  .edit-heading {
    ${PUBLIC_HEADING}
    font-size: 22px;
    line-height: 1.3;
  }

  .edit-heading:focus {
    outline: none;
  }

  .edit-text {
    max-width: 64ch;
    margin: 8px 0 0;
    font-size: 15px;
    line-height: 1.6;
    color: ${COLOR.textSecondary};
  }

  .edit-notice {
    margin-top: 18px;
  }

  .edit-fieldset {
    min-width: 0;
    margin: 20px 0 0;
    padding: 0;
    border: none;
  }

  .edit-legend {
    width: 100%;
    margin-bottom: 18px;
    padding: 0 0 8px;
    border-bottom: 1px solid ${COLOR.border};
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${COLOR.textSecondary};
  }

  .edit-fieldset-text {
    margin: -4px 0 20px;
    padding: 12px 14px;
    border-radius: ${BORDER_RADIUS};
    background-color: ${TRANSPARENT_COLOR.secondary};
    font-size: 15px;
    line-height: 1.6;
  }

  .edit-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px 20px;
  }

  .edit-field {
    min-width: 0;
  }

  .edit-field .MuiInputBase-root {
    border-radius: ${BORDER_RADIUS};
    font-size: 16px;
  }

  .edit-field .MuiInputBase-input {
    height: 24px;
    padding: 15px 14px;
  }

  .edit-field .MuiInputLabel-root {
    font-size: 16px;
    font-weight: 700;
    color: ${COLOR.text};
  }

  .edit-field .MuiInputLabel-root.Mui-focused {
    color: ${COLOR.link};
  }

  .edit-field .MuiInputLabel-root.Mui-error,
  .edit-field .MuiFormHelperText-root.Mui-error {
    color: ${COLOR.error};
  }

  .edit-field .MuiOutlinedInput-notchedOutline {
    border-color: ${COLOR.light};
    font-size: 16px;
    font-weight: 700;
  }

  .edit-field .MuiFormHelperText-root {
    margin: 6px 2px 0;
    font-size: 13.5px;
    line-height: 1.5;
    color: ${COLOR.textSecondary};
  }

  .edit-field .MuiFormHelperText-root.Mui-error {
    font-weight: 600;
  }

  .edit-actions {
    display: flex;
    flex-direction: column-reverse;
    gap: 12px;
    margin-top: 24px;
  }

  @media (min-width: ${BREAKPOINTS.SM}px) {
    .lookup-container {
      padding-top: 36px;
    }

    .lookup-card {
      padding: 28px 32px;
    }

    .lookup-idle,
    .lookup-skeleton {
      padding: 28px 32px;
    }

    .result-head {
      padding: 30px 32px 26px;
    }

    .result-section {
      padding: 26px 32px;
    }

    .result-row {
      padding: 20px;
    }

    .edit-prompt {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    .edit-prompt .MuiButton-root {
      flex-shrink: 0;
    }

    .edit-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .edit-field-wide {
      grid-column: 1 / -1;
    }

    .edit-actions {
      flex-direction: row;
      justify-content: flex-end;
    }
  }
`;
