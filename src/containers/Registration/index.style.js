import { styled } from '@mui/material/styles';
import { COLOR, TRANSPARENT_COLOR } from '@src/styles/color';
import { BORDER_RADIUS, BREAKPOINTS, BUTTON_RADIUS } from '@src/styles/config';
import {
  PUBLIC_CARD_RADIUS,
  PUBLIC_CONTAINER,
  PUBLIC_HEADING,
  PUBLIC_SOFT_SHADOW,
} from '@src/new-components/publicStyle';

export const StyledRegistration = styled('div')`
  .reg-container {
    ${PUBLIC_CONTAINER}
    max-width: 840px;
    padding-top: 28px;
  }

  /* ---------- Các bước ---------- */

  .reg-steps {
    display: flex;
    gap: 6px;
    margin: 0 0 16px;
    padding: 0;
    list-style: none;
  }

  .reg-step {
    position: relative;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
    padding-top: 12px;
    border-top: 4px solid ${COLOR.light};
    color: ${COLOR.textSecondary};
    font-size: 13px;
    font-weight: 600;
    line-height: 1.35;
  }

  .reg-step-index {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 1.5px solid ${COLOR.light};
    background-color: ${COLOR.white};
    font-size: 14px;
    font-weight: 800;
    font-variant-numeric: lining-nums;
  }

  .reg-step-index svg {
    font-size: 18px;
  }

  .reg-step-current {
    border-top-color: ${COLOR.primary};
    color: ${COLOR.text};
    font-weight: 800;
  }

  .reg-step-current .reg-step-index {
    border-color: ${COLOR.primary};
    background-color: ${COLOR.primary};
  }

  .reg-step-done {
    border-top-color: ${COLOR.secondary};
    color: ${COLOR.text};
  }

  .reg-step-done .reg-step-index {
    border-color: ${COLOR.link};
    background-color: ${COLOR.link};
    color: ${COLOR.white};
  }

  /* ---------- Thẻ nội dung ---------- */

  .reg-card {
    min-height: 420px;
    padding: 24px 20px 28px;
    box-sizing: border-box;
    border: 1px solid ${COLOR.border};
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.white};
    box-shadow: ${PUBLIC_SOFT_SHADOW};
  }

  .reg-heading {
    ${PUBLIC_HEADING}
    font-size: clamp(24px, 5vw, 30px);
    line-height: 1.25;
  }

  .reg-heading:focus {
    outline: none;
  }

  .reg-subheading {
    ${PUBLIC_HEADING}
    margin-top: 24px;
    font-size: 20px;
    line-height: 1.3;
  }

  .reg-text {
    max-width: 64ch;
    margin: 12px 0 0;
    font-size: 16px;
    line-height: 1.65;
    color: ${COLOR.textSecondary};
  }

  .reg-sbd-form {
    margin-top: 22px;
  }

  .reg-notice {
    margin-top: 18px;
  }

  .reg-sbd-chip {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
    margin: 12px 0 0;
    padding: 4px 14px;
    border-radius: 16px;
    background-color: ${COLOR.text};
    color: ${COLOR.white};
    font-size: 14px;
  }

  .reg-sbd-chip strong {
    font-size: 16px;
    letter-spacing: 0.06em;
    font-variant-numeric: tabular-nums;
  }

  .reg-sbd-chip-name {
    padding-left: 8px;
    border-left: 1px solid ${COLOR.textSecondary};
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .reg-form-head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px 16px;
  }

  .reg-link-button {
    min-height: 44px;
    padding: 0 4px;
    border: none;
    border-radius: 8px;
    background: none;
    color: ${COLOR.link};
    font-family: inherit;
    font-size: 15px;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 4px;
    cursor: pointer;
  }

  .reg-link-button:hover {
    color: ${COLOR.text};
  }

  .reg-required-note {
    margin: 20px 0 0;
    font-size: 14px;
    color: ${COLOR.textSecondary};
  }

  .reg-fieldset {
    min-width: 0;
    margin: 20px 0 0;
    padding: 0;
    border: none;
  }

  .reg-legend {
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

  .reg-fieldset-text {
    margin: -4px 0 20px;
    padding: 12px 14px;
    border-radius: ${BORDER_RADIUS};
    background-color: ${TRANSPARENT_COLOR.secondary};
    font-size: 15px;
    line-height: 1.6;
  }

  .reg-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px 20px;
  }

  .reg-field {
    min-width: 0;
  }

  .reg-field .MuiInputBase-root {
    border-radius: ${BORDER_RADIUS};
    font-size: 16px;
  }

  .reg-field .MuiInputBase-input {
    height: 24px;
    padding: 15px 14px;
  }

  .reg-field .MuiInputLabel-root {
    font-size: 16px;
    font-weight: 700;
    color: ${COLOR.text};
  }

  .reg-field .MuiInputLabel-root.Mui-focused {
    color: ${COLOR.link};
  }

  .reg-field .MuiInputLabel-root.Mui-error,
  .reg-field .MuiFormHelperText-root.Mui-error {
    color: ${COLOR.error};
  }

  .reg-field .MuiOutlinedInput-notchedOutline {
    border-color: ${COLOR.light};
    font-size: 16px;
    font-weight: 700;
  }

  .reg-field .MuiFormHelperText-root {
    margin: 6px 2px 0;
    font-size: 13.5px;
    line-height: 1.5;
    color: ${COLOR.textSecondary};
  }

  .reg-field .MuiFormHelperText-root.Mui-error {
    font-weight: 600;
  }

  .reg-summary {
    margin-top: 20px;
    padding: 20px;
    border: 1px solid ${COLOR.border};
    border-radius: ${BORDER_RADIUS};
    background-color: ${COLOR.background};
  }

  .reg-next {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin: 14px 0 0;
    padding: 0;
    list-style: none;
    counter-reset: reg-next;
  }

  .reg-next li {
    position: relative;
    min-height: 30px;
    padding-left: 44px;
    font-size: 16px;
    line-height: 1.6;
    counter-increment: reg-next;
  }

  .reg-next li::before {
    content: counter(reg-next);
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${COLOR.primary};
    font-size: 14px;
    font-weight: 800;
  }

  .reg-actions {
    display: flex;
    flex-direction: column-reverse;
    gap: 12px;
    margin-top: 28px;
  }

  .reg-actions-start {
    flex-direction: column;
  }

  @media (min-width: ${BREAKPOINTS.SM}px) {
    .reg-container {
      padding-top: 36px;
    }

    .reg-steps {
      gap: 10px;
      margin-bottom: 20px;
    }

    .reg-step {
      flex-direction: row;
      align-items: center;
      gap: 10px;
      font-size: 15px;
    }

    .reg-card {
      padding: 36px 40px 40px;
    }

    .reg-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .reg-field-wide {
      grid-column: 1 / -1;
    }

    .reg-summary {
      padding: 24px 28px;
    }

    .reg-actions {
      flex-direction: row;
      justify-content: flex-end;
      align-items: center;
    }

    .reg-actions-split {
      justify-content: space-between;
    }

    .reg-actions-start {
      flex-direction: row;
      justify-content: flex-start;
      gap: 20px;
    }
  }
`;
