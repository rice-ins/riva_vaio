import { styled, alpha } from '@mui/material/styles';
import { COLOR, TRANSPARENT_COLOR } from '@src/styles/color';
import {
  BORDER_RADIUS,
  BREAKPOINTS,
  BUTTON_RADIUS,
  FONT_FAMILY,
  HEADER_HEIGHT,
  HEADING_FONT_FAMILY,
} from '@src/styles/config';
import {
  PUBLIC_CONTAINER,
  PUBLIC_FOCUS_RING,
} from '@src/new-components/publicStyle';

const WORDMARK = `
  .wordmark {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    border-radius: 8px;
    color: ${COLOR.text};
    text-decoration: none;
  }

  .wordmark-name {
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 26px;
    font-weight: 700;
    letter-spacing: 0.02em;
    line-height: 1;
  }

  .wordmark-year {
    padding: 4px 10px;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${COLOR.primary};
    font-size: 14px;
    font-weight: 800;
    letter-spacing: 0.04em;
    line-height: 1.2;
    font-variant-numeric: lining-nums;
  }

  .wordmark:focus-visible {
    ${PUBLIC_FOCUS_RING}
  }
`;

export const StyledPublicLayout = styled('div')`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: ${COLOR.background};
  color: ${COLOR.text};
  font-family: ${FONT_FAMILY};
  font-size: 16px;
  line-height: 1.6;

  .skip-link {
    position: absolute;
    top: 8px;
    left: 8px;
    z-index: 1300;
    padding: 12px 18px;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${COLOR.text};
    color: ${COLOR.white};
    font-weight: 700;
    text-decoration: none;
    transform: translateY(-200%);
  }

  .skip-link:focus {
    transform: translateY(0);
    ${PUBLIC_FOCUS_RING}
  }

  .public-main {
    flex: 1;
    min-width: 0;
  }

  .public-main:focus {
    outline: none;
  }

  /* Nút trong trang công khai: chữ đủ lớn, vùng chạm tối thiểu 46px. */
  .public-main .MuiButton-root,
  header .MuiButton-root {
    min-height: 46px;
    font-family: ${FONT_FAMILY};
    font-size: 15px;
    line-height: 1.3;
    text-align: center;
  }

  .MuiButton-root.Mui-focusVisible,
  a:focus-visible,
  button:focus-visible {
    ${PUBLIC_FOCUS_RING}
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;

export const StyledPartnerBar = styled('aside')`
  background-color: ${COLOR.white};
  border-bottom: 1px solid ${COLOR.border};
  font-size: 12.5px;
  color: ${COLOR.textSecondary};

  .partner-bar-inner {
    ${PUBLIC_CONTAINER}
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    column-gap: 24px;
    row-gap: 4px;
    padding-top: 6px;
    padding-bottom: 6px;
  }

  .partner-group {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 10px;
  }

  .partner-group-label {
    font-weight: 700;
    color: ${COLOR.text};
  }

  .partner-list {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 14px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .partner-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 600;
  }

  .partner-logo {
    height: 18px;
    width: auto;
    object-fit: contain;
  }
`;

export const StyledHeader = styled('header')`
  position: sticky;
  top: 0;
  z-index: 1100;
  background-color: ${alpha(COLOR.white, 0.92)};
  backdrop-filter: saturate(1.4) blur(10px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &.header-scrolled {
    border-bottom-color: ${COLOR.border};
    box-shadow: 0 6px 20px ${alpha(COLOR.text, 0.05)};
  }

  .header-inner {
    ${PUBLIC_CONTAINER}
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    height: ${HEADER_HEIGHT}px;
  }

  ${WORDMARK}

  .header-nav {
    display: none;
    align-items: center;
    gap: 4px;
    margin-left: auto;
  }

  .header-link {
    position: relative;
    display: inline-flex;
    align-items: center;
    height: 44px;
    padding: 0 14px;
    border-radius: ${BUTTON_RADIUS};
    color: ${COLOR.textSecondary};
    font-size: 15px;
    font-weight: 600;
    text-decoration: none;
    transition: color 0.15s ease, background-color 0.15s ease;
  }

  .header-link:hover {
    color: ${COLOR.text};
    background-color: ${TRANSPARENT_COLOR.dark};
  }

  .header-link-active {
    color: ${COLOR.text};
    font-weight: 800;
  }

  .header-link-active::after {
    content: '';
    position: absolute;
    left: 14px;
    right: 14px;
    bottom: 4px;
    height: 3px;
    border-radius: 3px;
    background-color: ${COLOR.primary};
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .header-cta {
    display: none;
    padding: 8px 18px;
    white-space: nowrap;
  }

  .header-menu-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 46px;
    padding: 0;
    border: 1px solid ${COLOR.border};
    border-radius: 50%;
    background-color: ${COLOR.white};
    color: ${COLOR.text};
    cursor: pointer;
  }

  .header-menu-button:hover {
    background-color: ${COLOR.accent};
  }

  @media (min-width: ${BREAKPOINTS.MXS}px) {
    .header-cta {
      display: inline-flex;
    }
  }

  @media (min-width: ${BREAKPOINTS.SMD}px) {
    .header-nav {
      display: flex;
    }

    .header-menu-button {
      display: none;
    }
  }
`;

export const StyledMobileMenu = styled('div')`
  display: flex;
  flex-direction: column;
  width: min(320px, 86vw);
  min-height: 100%;
  padding: 12px 20px 24px;
  box-sizing: border-box;
  font-family: ${FONT_FAMILY};
  color: ${COLOR.text};

  ${WORDMARK}

  .menu-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 12px;
    border-bottom: 1px solid ${COLOR.border};
  }

  .menu-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 46px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background-color: ${COLOR.accent};
    color: ${COLOR.text};
    cursor: pointer;
  }

  .menu-nav {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 16px 0;
  }

  .menu-link {
    display: flex;
    align-items: center;
    min-height: 52px;
    padding: 0 16px;
    border-radius: ${BORDER_RADIUS};
    color: ${COLOR.text};
    font-size: 17px;
    font-weight: 600;
    text-decoration: none;
  }

  .menu-link:hover {
    background-color: ${TRANSPARENT_COLOR.dark};
  }

  .menu-link-active {
    background-color: ${TRANSPARENT_COLOR.primary};
    box-shadow: inset 4px 0 0 ${COLOR.primary};
    font-weight: 800;
  }

  .menu-hotline {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: auto;
    padding: 14px 16px;
    border: 1px solid ${COLOR.border};
    border-radius: ${BORDER_RADIUS};
    color: ${COLOR.text};
    text-decoration: none;
  }

  .menu-hotline svg {
    color: ${COLOR.link};
  }

  .menu-hotline-label {
    display: block;
    font-size: 13px;
    color: ${COLOR.textSecondary};
  }

  .menu-hotline-value {
    display: block;
    font-size: 17px;
    font-weight: 800;
  }

  a:focus-visible,
  button:focus-visible {
    ${PUBLIC_FOCUS_RING}
  }
`;

export const StyledFooter = styled('footer')`
  margin-top: 72px;
  background-color: ${COLOR.text};
  color: ${alpha(COLOR.white, 0.86)};

  .footer-inner {
    ${PUBLIC_CONTAINER}
    display: grid;
    grid-template-columns: 1fr;
    gap: 36px;
    padding-top: 48px;
    padding-bottom: 36px;
  }

  .footer-wordmark {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 32px;
    font-weight: 700;
    line-height: 1;
    color: ${COLOR.white};
  }

  .footer-wordmark-year {
    padding: 4px 12px;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${COLOR.primary};
    color: ${COLOR.text};
    font-family: ${FONT_FAMILY};
    font-size: 15px;
    font-weight: 800;
    letter-spacing: 0.04em;
  }

  .footer-name {
    margin: 16px 0 0;
    max-width: 34ch;
    font-size: 15px;
    line-height: 1.6;
  }

  .footer-slogan {
    margin: 12px 0 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 18px;
    font-style: italic;
    color: ${COLOR.primary};
  }

  /* Logo đặt trên ô nền trắng vì nhiều logo có chữ tối, không đọc được trên
     nền footer. */
  .footer-logos {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 24px 0 0;
    padding: 0;
    list-style: none;
  }

  .footer-logo-tile {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 48px;
    padding: 0 12px;
    border-radius: ${BORDER_RADIUS};
    background-color: ${COLOR.white};
  }

  .footer-logo {
    height: 28px;
    max-width: 96px;
    object-fit: contain;
  }

  .footer-heading {
    margin: 0 0 12px;
    font-family: ${FONT_FAMILY};
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${alpha(COLOR.white, 0.7)};
  }

  .footer-list {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .footer-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    border-radius: 6px;
    color: ${COLOR.white};
    font-size: 15px;
    font-weight: 600;
    text-decoration: none;
  }

  .footer-link:hover {
    color: ${COLOR.primary};
  }

  .footer-link:focus-visible {
    outline-color: ${COLOR.primary};
  }

  .footer-channel {
    gap: 12px;
    padding: 4px 0;
  }

  .footer-channel svg {
    font-size: 20px;
    color: ${COLOR.primary};
  }

  .footer-channel-label {
    display: block;
    font-size: 12px;
    font-weight: 500;
    color: ${alpha(COLOR.white, 0.7)};
  }

  .footer-channel-value {
    display: block;
    overflow-wrap: anywhere;
  }

  .footer-bottom {
    ${PUBLIC_CONTAINER}
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-top: 20px;
    padding-bottom: 28px;
    border-top: 1px solid ${alpha(COLOR.white, 0.16)};
    font-size: 13px;
    line-height: 1.6;
    color: ${alpha(COLOR.white, 0.72)};
  }

  .footer-disclaimer,
  .footer-owner {
    margin: 0;
  }

  .footer-disclaimer {
    max-width: 78ch;
  }

  .footer-owner {
    font-weight: 700;
    color: ${COLOR.white};
    white-space: nowrap;
  }

  @media (min-width: ${BREAKPOINTS.SMD}px) {
    margin-top: 96px;

    .footer-inner {
      grid-template-columns: 1.4fr 0.8fr 1fr;
      gap: 48px;
      padding-top: 64px;
      padding-bottom: 48px;
    }

    .footer-bottom {
      flex-direction: row;
      justify-content: space-between;
      align-items: flex-start;
      gap: 32px;
    }
  }
`;
