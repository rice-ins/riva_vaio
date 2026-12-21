import { styled, alpha } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import {
  BREAKPOINTS,
  BUTTON_RADIUS,
  HEADING_FONT_FAMILY,
} from '@src/styles/config';
import { PUBLIC_FOCUS_RING } from '../publicStyle';

const NOTCH = 12;

export const StyledPublicSbdTicket = styled('div')`
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  background-color: ${COLOR.primary};
  color: ${COLOR.text};
  overflow: hidden;

  .ticket-main {
    padding: 22px 20px 20px;
  }

  .ticket-label {
    margin: 0;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .ticket-number {
    margin: 6px 0 14px;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: clamp(34px, 10vw, 52px);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: 0.04em;
    font-variant-numeric: lining-nums tabular-nums;
    overflow-wrap: anywhere;
    user-select: all;
  }

  .ticket-copy {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 18px;
    border: 1.5px solid ${COLOR.text};
    border-radius: ${BUTTON_RADIUS};
    background-color: transparent;
    color: ${COLOR.text};
    font-family: inherit;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease;
  }

  .ticket-copy svg {
    font-size: 18px;
  }

  .ticket-copy:hover {
    background-color: ${COLOR.text};
    color: ${COLOR.white};
  }

  .ticket-copy:focus-visible {
    ${PUBLIC_FOCUS_RING}
    outline-color: ${COLOR.text};
  }

  .ticket-live {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  .ticket-stub {
    position: relative;
    padding: 18px 20px 20px;
    border-top: 2px dashed ${alpha(COLOR.text, 0.35)};
    background-color: ${alpha(COLOR.white, 0.45)};
  }

  /* Hai vết khuyết ở hai đầu đường xé của vé. */
  .ticket-stub::before,
  .ticket-stub::after {
    content: '';
    position: absolute;
    top: -${NOTCH + 1}px;
    width: ${NOTCH * 2}px;
    height: ${NOTCH * 2}px;
    border-radius: 50%;
    background-color: ${COLOR.white};
  }

  .ticket-stub::before {
    left: -${NOTCH}px;
  }

  .ticket-stub::after {
    right: -${NOTCH}px;
  }

  .ticket-stub-row {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    margin: 0 0 6px;
    font-size: 15px;
  }

  .ticket-stub-label {
    flex-shrink: 0;
  }

  .ticket-stub-value {
    font-weight: 700;
    text-align: right;
    overflow-wrap: anywhere;
  }

  .ticket-note {
    margin: 10px 0 0;
    font-size: 14px;
    line-height: 1.55;
  }

  @media (min-width: ${BREAKPOINTS.SM}px) {
    .ticket-main {
      padding: 28px 28px 24px;
    }

    .ticket-stub {
      padding: 20px 28px 24px;
    }
  }
`;
