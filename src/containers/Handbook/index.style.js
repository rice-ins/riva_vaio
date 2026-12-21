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
  PUBLIC_CARD_RADIUS,
  PUBLIC_CONTAINER,
  PUBLIC_HEADING,
  PUBLIC_SOFT_SHADOW,
} from '@src/new-components/publicStyle';

// Thanh mục lục dính ngay dưới header khi ở màn hình hẹp.
const MOBILE_NAV_HEIGHT = 56;

// html đã có scroll-padding-top: 80px (src/index.css) và trình duyệt cộng
// thêm scroll-margin-top của mục đích, nên chỉ đặt phần chênh lệch ở đây để
// tiêu đề mục không bị đẩy xuống quá xa khi nhảy tới bằng hash.
const PAGE_SCROLL_PADDING = 80;
const scrollMargin = (offset) =>
  `${Math.max(offset - PAGE_SCROLL_PADDING, 0)}px`;

export const StyledHandbook = styled('div')`
  ul,
  ol {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .hb-header-facts {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 20px;
  }

  .hb-header-facts li {
    padding: 6px 14px;
    border: 1px solid ${COLOR.border};
    border-radius: ${BUTTON_RADIUS};
    background-color: ${COLOR.white};
    font-size: 14px;
    font-weight: 700;
    font-variant-numeric: lining-nums;
  }

  .hb-layout {
    ${PUBLIC_CONTAINER}
  }

  /* ---------- Mục lục ---------- */

  .hb-nav {
    position: sticky;
    top: ${HEADER_HEIGHT}px;
    z-index: 1000;
    margin: 0 -20px;
    background-color: ${alpha(COLOR.background, 0.96)};
    backdrop-filter: blur(8px);
    border-bottom: 1px solid ${COLOR.border};
  }

  .hb-nav-title {
    display: none;
  }

  .hb-nav-list {
    display: flex;
    gap: 6px;
    height: ${MOBILE_NAV_HEIGHT}px;
    padding: 0 20px;
    box-sizing: border-box;
    align-items: center;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .hb-nav-list::-webkit-scrollbar {
    display: none;
  }

  .hb-nav-list li {
    flex-shrink: 0;
  }

  .hb-nav-link {
    display: inline-flex;
    align-items: center;
    min-height: 40px;
    padding: 0 14px;
    border: 1px solid ${COLOR.border};
    border-radius: ${BUTTON_RADIUS};
    background-color: ${COLOR.white};
    color: ${COLOR.textSecondary};
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;
    white-space: nowrap;
    transition: background-color 0.15s ease, color 0.15s ease,
      border-color 0.15s ease;
  }

  .hb-nav-link:hover {
    color: ${COLOR.text};
    border-color: ${COLOR.textSecondary};
  }

  .hb-nav-link-active,
  .hb-nav-link-active:hover {
    border-color: ${COLOR.text};
    background-color: ${COLOR.text};
    color: ${COLOR.white};
  }

  /* ---------- Nội dung ---------- */

  .hb-content {
    min-width: 0;
    padding-top: 8px;
  }

  .hb-section {
    padding-top: 44px;
    scroll-margin-top: ${scrollMargin(HEADER_HEIGHT + MOBILE_NAV_HEIGHT)};
  }

  .hb-section-number {
    margin: 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 20px;
    font-weight: 700;
    line-height: 1;
    color: ${COLOR.secondary};
    font-variant-numeric: lining-nums;
  }

  .hb-section-number::after {
    content: '';
    display: inline-block;
    width: 40px;
    height: 3px;
    margin-left: 10px;
    border-radius: 3px;
    background-color: ${COLOR.primary};
    vertical-align: middle;
  }

  .hb-section-title {
    ${PUBLIC_HEADING}
    margin-top: 10px;
    font-size: clamp(26px, 5vw, 34px);
    line-height: 1.2;
  }

  .hb-section-title:focus,
  .hb-download-title:focus {
    outline: none;
  }

  .hb-section-lead {
    max-width: 66ch;
    margin: 12px 0 0;
    font-size: 17px;
    line-height: 1.7;
    color: ${COLOR.textSecondary};
  }

  .hb-note {
    margin-top: 16px;
  }

  /* Thư chào mừng */

  .hb-letter {
    position: relative;
    margin: 24px 0 0;
    padding: 28px 22px 24px;
    border: 1px solid ${COLOR.border};
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.white};
    box-shadow: ${PUBLIC_SOFT_SHADOW};
  }

  .hb-letter::before {
    content: '';
    position: absolute;
    top: 0;
    left: 22px;
    width: 56px;
    height: 6px;
    border-radius: 0 0 6px 6px;
    background-color: ${COLOR.primary};
  }

  .hb-letter blockquote {
    margin: 0;
  }

  .hb-letter p {
    margin: 0 0 14px;
    font-size: 16px;
    line-height: 1.75;
  }

  .hb-letter .hb-letter-greeting {
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 18px;
    font-style: italic;
    font-weight: 600;
  }

  .hb-letter figcaption {
    margin-top: 18px;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 18px;
    font-weight: 700;
    text-align: right;
  }

  /* Chương trình */

  .hb-day {
    margin-top: 24px;
    padding: 22px 20px 20px;
    border: 1px solid ${COLOR.border};
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.white};
    box-shadow: ${PUBLIC_SOFT_SHADOW};
  }

  .hb-day-date {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 12px;
    margin: 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 30px;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.01em;
    font-variant-numeric: lining-nums;
  }

  .hb-day-weekday {
    padding: 3px 12px;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${COLOR.primary};
    font-family: ${FONT_FAMILY};
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .hb-day-title {
    margin: 10px 0 0;
    font-size: 18px;
    font-weight: 800;
    line-height: 1.4;
  }

  .hb-day-summary {
    margin: 6px 0 0;
    font-size: 15px;
    line-height: 1.6;
    color: ${COLOR.textSecondary};
  }

  .hb-rows {
    margin-top: 16px;
    border-top: 1px solid ${COLOR.border};
  }

  .hb-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 2px;
    padding: 12px 0;
    border-bottom: 1px solid ${COLOR.border};
  }

  .hb-row-time {
    font-size: 15px;
    font-weight: 800;
    color: ${COLOR.link};
    font-variant-numeric: tabular-nums lining-nums;
  }

  .hb-row-text {
    font-size: 16px;
    line-height: 1.55;
  }

  .hb-row-main {
    margin: 0 -12px;
    padding: 12px;
    border-radius: ${BORDER_RADIUS};
    border-bottom-color: transparent;
    background-color: ${TRANSPARENT_COLOR.primary};
  }

  .hb-row-main .hb-row-text {
    font-weight: 800;
  }

  .hb-row-main .hb-row-time {
    color: ${COLOR.text};
  }

  .hb-bullets {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 16px;
  }

  .hb-bullets li {
    position: relative;
    padding-left: 22px;
    font-size: 16px;
    line-height: 1.6;
  }

  .hb-bullets li::before {
    content: '';
    position: absolute;
    top: 9px;
    left: 2px;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background-color: ${COLOR.secondary};
  }

  /* Địa điểm */

  .hb-zones {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    margin-top: 24px;
  }

  .hb-zone {
    display: flex;
    gap: 14px;
    padding: 18px;
    border: 1px solid ${COLOR.border};
    border-radius: ${BORDER_RADIUS};
    background-color: ${COLOR.white};
  }

  .hb-zone-number {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background-color: ${COLOR.text};
    color: ${COLOR.white};
    font-size: 16px;
    font-weight: 800;
  }

  .hb-zone-title {
    margin: 0;
    font-size: 17px;
    font-weight: 800;
    line-height: 1.4;
  }

  .hb-zone-text {
    margin: 4px 0 0;
    font-size: 15px;
    line-height: 1.6;
    color: ${COLOR.textSecondary};
  }

  /* Cần biết */

  .hb-facts {
    margin: 24px 0 0;
    border: 1px solid ${COLOR.border};
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.white};
    overflow: hidden;
  }

  .hb-fact {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
    padding: 16px 20px;
  }

  .hb-fact + .hb-fact {
    border-top: 1px solid ${COLOR.border};
  }

  .hb-fact dt {
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${COLOR.link};
  }

  .hb-fact dd {
    margin: 0;
    font-size: 16px;
    line-height: 1.6;
  }

  /* 11 lĩnh vực */

  .hb-fields {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
    margin-top: 24px;
  }

  .hb-field {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
    border: 1px solid ${COLOR.border};
    border-radius: ${BORDER_RADIUS};
    background-color: ${COLOR.white};
  }

  .hb-field-number {
    flex-shrink: 0;
    width: 40px;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 26px;
    font-weight: 700;
    line-height: 1;
    color: ${COLOR.secondary};
    font-variant-numeric: lining-nums tabular-nums;
  }

  .hb-field-text {
    min-width: 0;
  }

  .hb-field-name {
    display: block;
    font-size: 16px;
    font-weight: 800;
    line-height: 1.4;
  }

  .hb-field-english {
    display: block;
    font-size: 14px;
    color: ${COLOR.textSecondary};
  }

  /* Nội quy */

  .hb-rules {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    margin-top: 24px;
  }

  .hb-rule-card {
    padding: 20px;
    border-radius: ${PUBLIC_CARD_RADIUS};
    border: 1px solid ${COLOR.border};
    border-top-width: 5px;
    background-color: ${COLOR.white};
  }

  .hb-rule-do {
    border-top-color: ${COLOR.success};
  }

  .hb-rule-dont {
    border-top-color: ${COLOR.error};
  }

  .hb-rule-title {
    margin: 0;
    font-size: 14px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .hb-rule-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 16px;
  }

  .hb-rule-list li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    font-size: 16px;
    line-height: 1.55;
  }

  .hb-rule-list svg {
    flex-shrink: 0;
    margin-top: 1px;
    padding: 2px;
    border-radius: 50%;
    font-size: 18px;
    color: ${COLOR.white};
  }

  .hb-rule-do svg {
    background-color: ${COLOR.success};
  }

  .hb-rule-dont svg {
    background-color: ${COLOR.error};
  }

  /* Checklist */

  .hb-checklists {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    margin-top: 24px;
  }

  .hb-checklist {
    min-width: 0;
    margin: 0;
    padding: 20px 20px 12px;
    border: 1px solid ${COLOR.border};
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.white};
  }

  .hb-checklist legend {
    float: left;
    width: 100%;
    margin-bottom: 8px;
    padding: 0;
    font-size: 14px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .hb-check {
    clear: both;
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 48px;
    padding: 4px 0;
    cursor: pointer;
  }

  .hb-check input {
    position: absolute;
    width: 26px;
    height: 26px;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  .hb-check-box {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    box-sizing: border-box;
    border: 2px solid ${COLOR.textSecondary};
    border-radius: 8px;
    background-color: ${COLOR.white};
    transition: background-color 0.15s ease, border-color 0.15s ease;
  }

  .hb-check-box svg {
    font-size: 20px;
    opacity: 0;
  }

  .hb-check input:checked + .hb-check-box {
    border-color: ${COLOR.text};
    background-color: ${COLOR.primary};
  }

  .hb-check input:checked + .hb-check-box svg {
    opacity: 1;
  }

  .hb-check input:focus-visible + .hb-check-box {
    outline: 3px solid ${COLOR.secondary};
    outline-offset: 2px;
  }

  .hb-check-text {
    font-size: 16px;
    line-height: 1.5;
  }

  .hb-check input:checked ~ .hb-check-text {
    color: ${COLOR.textSecondary};
    text-decoration: line-through;
  }

  /* Giải thưởng & IAIO */

  .hb-awards {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    margin-top: 24px;
  }

  .hb-award-card {
    padding: 22px 20px;
    border: 1px solid ${COLOR.border};
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.white};
  }

  .hb-award-team {
    border-color: ${COLOR.primary};
    background-color: ${TRANSPARENT_COLOR.primary};
  }

  .hb-card-title {
    ${PUBLIC_HEADING}
    font-size: 21px;
    line-height: 1.3;
  }

  .hb-card-text {
    margin: 10px 0 0;
    font-size: 16px;
    line-height: 1.65;
  }

  .hb-award-tiers {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 16px;
  }

  .hb-award-tiers li {
    padding: 6px 14px;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${COLOR.primary};
    font-size: 14px;
    font-weight: 800;
  }

  .hb-team-numbers {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 24px;
    margin: 12px 0 0;
    font-size: 16px;
    font-weight: 700;
  }

  .hb-team-numbers strong {
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 40px;
    line-height: 1;
    font-variant-numeric: lining-nums;
  }

  .hb-iaio {
    position: relative;
    overflow: hidden;
    margin-top: 16px;
    padding: 26px 22px;
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.text};
    color: ${COLOR.white};
  }

  .hb-iaio::after {
    content: '';
    position: absolute;
    right: -60px;
    bottom: -80px;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background-color: ${COLOR.secondary};
    opacity: 0.35;
    pointer-events: none;
  }

  .hb-iaio > * {
    position: relative;
    z-index: 1;
  }

  .hb-iaio-eyebrow {
    margin: 0;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${COLOR.primary};
  }

  .hb-iaio-title {
    margin: 8px 0 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 30px;
    font-weight: 700;
    line-height: 1.2;
    font-variant-numeric: lining-nums;
  }

  .hb-iaio-place {
    margin: 6px 0 0;
    font-size: 15px;
    font-weight: 800;
    color: ${COLOR.primary};
  }

  .hb-iaio-text {
    max-width: 62ch;
    margin: 12px 0 0;
    font-size: 16px;
    line-height: 1.65;
    color: ${alpha(COLOR.white, 0.9)};
  }

  /* Kênh chính thức */

  .hb-channels {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    margin-top: 24px;
  }

  .hb-channel {
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 68px;
    padding: 12px 16px;
    box-sizing: border-box;
    border: 1px solid ${COLOR.border};
    border-radius: ${BORDER_RADIUS};
    background-color: ${COLOR.white};
    color: ${COLOR.text};
    text-decoration: none;
    transition: border-color 0.15s ease;
  }

  .hb-channel:hover {
    border-color: ${COLOR.secondary};
  }

  .hb-channel-icon {
    flex-shrink: 0;
    font-size: 24px;
    color: ${COLOR.link};
  }

  .hb-channel-text {
    flex: 1;
    min-width: 0;
  }

  .hb-channel-label {
    display: block;
    font-size: 13px;
    color: ${COLOR.textSecondary};
  }

  .hb-channel-value {
    display: block;
    font-size: 16px;
    font-weight: 800;
    overflow-wrap: anywhere;
  }

  .hb-channel-external {
    flex-shrink: 0;
    font-size: 18px;
    color: ${COLOR.textSecondary};
  }

  .hb-thanks {
    margin: 24px 0 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 18px;
    font-style: italic;
    line-height: 1.65;
  }

  .hb-disclaimer {
    margin: 14px 0 0;
    padding-left: 14px;
    border-left: 3px solid ${COLOR.light};
    font-size: 14px;
    line-height: 1.6;
    color: ${COLOR.textSecondary};
  }

  /* ---------- Tải sổ tay ---------- */

  .hb-download {
    display: flex;
    flex-direction: column;
    gap: 18px;
    margin-top: 56px;
    padding: 26px 22px;
    border: 2px solid ${COLOR.text};
    border-radius: 28px;
    background-color: ${COLOR.primary};
    scroll-margin-top: ${scrollMargin(HEADER_HEIGHT + MOBILE_NAV_HEIGHT + 16)};
  }

  .hb-download-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background-color: ${COLOR.text};
    color: ${COLOR.primary};
  }

  .hb-download-icon svg {
    font-size: 30px;
  }

  .hb-download-body {
    min-width: 0;
    flex: 1;
  }

  .hb-download-title {
    ${PUBLIC_HEADING}
    font-size: clamp(24px, 5vw, 30px);
    line-height: 1.2;
  }

  .hb-download-text {
    max-width: 56ch;
    margin: 8px 0 0;
    font-size: 16px;
    line-height: 1.6;
  }

  /* Chiều cao cố định cho cả ba trạng thái (đang tải, có file, chưa có). */
  .hb-download-state {
    min-height: 104px;
    margin-top: 16px;
  }

  .hb-download-skeleton {
    background-color: ${alpha(COLOR.text, 0.14)};
  }

  .hb-download-skeleton.MuiSkeleton-rectangular {
    margin-top: 10px;
    border-radius: ${BUTTON_RADIUS};
  }

  .hb-download-file {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0 0 14px;
  }

  .hb-download-name {
    font-size: 16px;
    font-weight: 800;
    overflow-wrap: anywhere;
  }

  .hb-download-meta {
    font-size: 14px;
    font-weight: 600;
    font-variant-numeric: lining-nums;
  }

  .hb-download .MuiButton-root {
    background-color: ${COLOR.text};
    color: ${COLOR.white};
  }

  .hb-download .MuiButton-root:hover {
    background-color: ${COLOR.black};
  }

  .hb-download .MuiButton-root.Mui-focusVisible {
    outline-color: ${COLOR.text};
  }

  .hb-download-empty {
    display: inline-block;
    margin: 0;
    padding: 12px 16px;
    border: 1.5px dashed ${alpha(COLOR.text, 0.5)};
    border-radius: ${BORDER_RADIUS};
    font-size: 15px;
    font-weight: 600;
    line-height: 1.55;
  }

  /* ---------- Từ 600px ---------- */

  @media (min-width: ${BREAKPOINTS.SM}px) {
    .hb-nav {
      margin: 0 -32px;
    }

    .hb-nav-list {
      padding: 0 32px;
    }

    .hb-letter {
      padding: 36px 36px 30px;
    }

    .hb-letter::before {
      left: 36px;
    }

    .hb-day {
      padding: 28px 28px 24px;
    }

    .hb-row {
      grid-template-columns: 132px minmax(0, 1fr);
      gap: 16px;
      align-items: baseline;
    }

    .hb-zones,
    .hb-fields,
    .hb-rules,
    .hb-checklists,
    .hb-awards,
    .hb-channels {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .hb-fact {
      grid-template-columns: 180px minmax(0, 1fr);
      gap: 20px;
      align-items: baseline;
      padding: 18px 24px;
    }

    .hb-iaio {
      padding: 36px;
    }

    .hb-download {
      flex-direction: row;
      align-items: flex-start;
      gap: 24px;
      padding: 36px;
    }
  }

  /* ---------- Từ 1002px: mục lục thành cột bên trái ---------- */

  @media (min-width: ${BREAKPOINTS.MD}px) {
    .hb-layout {
      display: grid;
      grid-template-columns: 232px minmax(0, 1fr);
      gap: 56px;
      align-items: start;
    }

    .hb-nav {
      top: ${HEADER_HEIGHT + 32}px;
      margin: 48px 0 0;
      background: none;
      backdrop-filter: none;
      border-bottom: none;
    }

    .hb-nav-title {
      display: block;
      margin: 0 0 12px;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: ${COLOR.textSecondary};
    }

    .hb-nav-list {
      flex-direction: column;
      align-items: stretch;
      gap: 0;
      height: auto;
      padding: 0;
      overflow: visible;
      border-left: 2px solid ${COLOR.border};
    }

    .hb-nav-link {
      display: flex;
      min-height: 40px;
      margin-left: -2px;
      padding: 0 16px;
      border: none;
      border-left: 2px solid transparent;
      border-radius: 0;
      background: none;
      font-weight: 600;
      white-space: normal;
    }

    .hb-nav-link-active,
    .hb-nav-link-active:hover {
      border-left-color: ${COLOR.primary};
      border-left-width: 4px;
      padding-left: 14px;
      background: none;
      color: ${COLOR.text};
      font-weight: 800;
    }

    .hb-content {
      max-width: 780px;
      padding-top: 0;
    }

    .hb-section {
      padding-top: 56px;
      scroll-margin-top: ${scrollMargin(HEADER_HEIGHT + 16)};
    }

    .hb-section:first-of-type {
      padding-top: 48px;
    }

    .hb-download {
      scroll-margin-top: ${scrollMargin(HEADER_HEIGHT + 32)};
    }
  }
`;
