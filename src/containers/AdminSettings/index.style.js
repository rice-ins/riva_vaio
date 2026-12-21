import { alpha, styled } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import { BORDER_RADIUS, BOX_SHADOW, BUTTON_RADIUS } from '@src/styles/config';

export const StyledAdminSettings = styled('div')`
  .settings-grid {
    display: flex;
    flex-direction: column;
    gap: 20px;
    max-width: 920px;
  }

  .settings-text {
    margin: 0 0 16px;
    max-width: 72ch;
    font-size: 14px;
    line-height: 1.6;
    color: ${COLOR.text};
  }

  .settings-prefix-row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 16px 32px;
    margin-bottom: 16px;
  }

  .settings-prefix-input {
    flex: 0 1 280px;
    min-width: 220px;
  }

  .settings-prefix-input input {
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  .settings-example {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .settings-example-label,
  .settings-example-note {
    font-size: 12px;
    color: ${COLOR.textSecondary};
  }

  .settings-example-value {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.06em;
    line-height: 1.3;
  }

  .settings-example-prefix {
    padding: 0 4px;
    border-radius: 4px;
    background-color: ${COLOR.primary40};
    color: ${COLOR.text};
  }

  .settings-example-digits {
    color: ${COLOR.textSecondary};
  }

  .settings-switches {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .settings-switches li {
    padding: 12px 20px;
    border-top: 1px solid ${COLOR.border};
  }

  .settings-switch-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .settings-switch-text {
    flex: 1;
    min-width: 0;
  }

  .settings-switch-label {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 10px;
    font-size: 14px;
    font-weight: 700;
    color: ${COLOR.text};
  }

  .settings-switch-description {
    margin-top: 2px;
    font-size: 13px;
    line-height: 1.55;
    color: ${COLOR.textSecondary};
  }

  .settings-switch-state {
    flex-shrink: 0;
    min-width: 32px;
    font-size: 13px;
    font-weight: 600;
    text-align: right;
    color: ${COLOR.textSecondary};
  }

  .settings-switch-warning {
    margin-top: 8px;
  }

  .settings-changed {
    padding: 0 8px;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${alpha(COLOR.warning, 0.18)};
    font-size: 11px;
    font-weight: 700;
    line-height: 18px;
  }

  .settings-file-input {
    display: none;
  }

  .settings-handbook {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border: 1px solid ${COLOR.border};
    border-radius: ${BORDER_RADIUS};
  }

  .settings-handbook-empty {
    border-style: dashed;
    background-color: ${COLOR.background};
  }

  .settings-handbook-icon {
    flex-shrink: 0;
    font-size: 30px;
    color: ${COLOR.error};
  }

  .settings-handbook-empty .settings-handbook-icon {
    color: ${COLOR.light};
  }

  .settings-handbook-text {
    min-width: 0;
  }

  .settings-handbook-name {
    font-size: 14px;
    font-weight: 700;
    color: ${COLOR.text};
    overflow-wrap: anywhere;
  }

  .settings-handbook-meta {
    margin-top: 2px;
    font-size: 13px;
    color: ${COLOR.textSecondary};
  }

  .settings-handbook-progress {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 12px;
    font-size: 13px;
    color: ${COLOR.textSecondary};
  }

  .settings-handbook-alert {
    margin-top: 12px;
  }

  .settings-handbook-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    margin-top: 12px;
  }

  .settings-handbook-hint {
    font-size: 13px;
    color: ${COLOR.textSecondary};
  }

  /* Thanh lưu luôn nằm ở đáy khung nhìn để thấy ngay còn thay đổi chưa lưu. */
  .settings-savebar {
    position: sticky;
    bottom: 12px;
    z-index: 2;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 16px;
    max-width: 920px;
    margin-top: 20px;
    padding: 10px 12px 10px 20px;
    box-sizing: border-box;
    border: 1px solid ${COLOR.border};
    border-radius: ${BORDER_RADIUS};
    background-color: ${COLOR.white};
    box-shadow: ${BOX_SHADOW};
  }

  .settings-savebar-dirty {
    border-color: ${COLOR.warning};
  }

  .settings-savebar-text {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
    min-width: 0;
    font-size: 14px;
    color: ${COLOR.textSecondary};
  }

  .settings-savebar-dirty .settings-savebar-text {
    font-weight: 700;
    color: ${COLOR.text};
  }

  .settings-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: ${COLOR.warning};
  }

  .settings-savebar-error {
    flex-basis: 100%;
    font-weight: 600;
    color: ${COLOR.error};
  }

  .settings-savebar-actions {
    display: flex;
    gap: 8px;
    margin-left: auto;
  }
`;
