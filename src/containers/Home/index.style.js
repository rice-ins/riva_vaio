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
  PUBLIC_EYEBROW,
  PUBLIC_HEADING,
  PUBLIC_SOFT_SHADOW,
} from '@src/new-components/publicStyle';

const NOTCH = 13;

export const StyledHome = styled('div')`
  overflow-x: hidden;

  ul,
  ol {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .home-container {
    ${PUBLIC_CONTAINER}
  }

  .home-section {
    padding: 56px 0;
  }

  .home-section-white {
    background-color: ${COLOR.white};
    border-top: 1px solid ${COLOR.border};
    border-bottom: 1px solid ${COLOR.border};
  }

  .home-section-tight {
    padding-top: 8px;
  }

  .home-section-last {
    padding-bottom: 0;
  }

  /* ---------- Tiêu đề khối ---------- */

  .section-heading {
    max-width: 720px;
    margin-bottom: 32px;
  }

  .section-eyebrow {
    ${PUBLIC_EYEBROW}
  }

  .section-title {
    ${PUBLIC_HEADING}
    margin-top: 10px;
    font-size: clamp(26px, 4.6vw, 38px);
    line-height: 1.2;
  }

  .section-description {
    margin: 14px 0 0;
    font-size: 16px;
    line-height: 1.65;
    color: ${COLOR.textSecondary};
  }

  /* ---------- Hero ---------- */

  .home-hero {
    position: relative;
    background: linear-gradient(
      180deg,
      ${COLOR.white} 0%,
      ${COLOR.white} 55%,
      ${COLOR.background} 100%
    );
  }

  .hero-inner {
    ${PUBLIC_CONTAINER}
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    padding-top: 40px;
    padding-bottom: 48px;
  }

  .hero-copy {
    min-width: 0;
    animation: home-rise 0.5s ease-out both;
  }

  .hero-eyebrow {
    ${PUBLIC_EYEBROW}
    display: inline-block;
    padding: 6px 12px;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${TRANSPARENT_COLOR.secondary};
    font-size: 12px;
  }

  .hero-title {
    ${PUBLIC_HEADING}
    margin-top: 18px;
    font-size: clamp(36px, 9.4vw, 68px);
    line-height: 1.08;
    letter-spacing: -0.02em;
  }

  /* Vệt bút dạ vàng dưới "Việt Nam 2027". */
  .hero-title-accent {
    padding: 0 0.08em;
    background-image: linear-gradient(
      transparent 58%,
      ${COLOR.primary} 58%,
      ${COLOR.primary} 92%,
      transparent 92%
    );
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
    font-variant-numeric: lining-nums;
  }

  .hero-slogan {
    margin: 20px 0 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: clamp(19px, 3.6vw, 24px);
    font-style: italic;
    line-height: 1.4;
    color: ${COLOR.link};
  }

  .hero-lead {
    max-width: 52ch;
    margin: 14px 0 0;
    font-size: 17px;
    line-height: 1.65;
    color: ${COLOR.textSecondary};
  }

  .hero-meta {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 22px;
  }

  .hero-meta li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 16px;
    font-weight: 700;
    line-height: 1.45;
  }

  .hero-meta svg {
    flex-shrink: 0;
    font-size: 22px;
    color: ${COLOR.secondary};
  }

  .hero-actions {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    margin-top: 28px;
  }

  .hero-text-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 46px;
    padding: 0 8px;
    border-radius: 8px;
    color: ${COLOR.link};
    font-size: 15px;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  .hero-text-link:hover {
    color: ${COLOR.text};
  }

  .hero-visual {
    position: relative;
    display: flex;
    justify-content: center;
    min-width: 0;
    padding: 8px 8px 16px;
    animation: home-rise 0.6s 0.1s ease-out both;
  }

  .hero-network {
    position: absolute;
    top: -24px;
    left: 50%;
    width: min(470px, 118%);
    transform: translateX(-50%);
    pointer-events: none;
  }

  .hero-ticket,
  .hero-ticket-shadow {
    width: 100%;
    max-width: 340px;
    border-radius: 22px;
  }

  .hero-ticket-shadow {
    position: absolute;
    top: 8px;
    bottom: 16px;
    left: 50%;
    background-color: ${COLOR.secondary};
    transform: translateX(-50%) rotate(4deg);
    opacity: 0.9;
  }

  .hero-ticket {
    position: relative;
    overflow: hidden;
    background-color: ${COLOR.white};
    border: 1px solid ${COLOR.border};
    box-shadow: 0 24px 48px ${alpha(COLOR.text, 0.14)};
    transform: rotate(-2deg);
  }

  .hero-ticket-main {
    padding: 24px 24px 20px;
    background-color: ${COLOR.primary};
  }

  .hero-ticket-round {
    margin: 0;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .hero-ticket-days {
    margin: 10px 0 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 84px;
    font-weight: 700;
    line-height: 0.95;
    letter-spacing: -0.03em;
    font-variant-numeric: lining-nums;
  }

  .hero-ticket-month {
    margin: 8px 0 0;
    font-size: 17px;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .hero-ticket-place {
    margin: 12px 0 0;
    font-size: 15px;
    font-weight: 600;
  }

  .hero-ticket-stub {
    position: relative;
    padding: 20px 24px 22px;
    border-top: 2px dashed ${COLOR.light};
  }

  .hero-ticket-stub::before,
  .hero-ticket-stub::after {
    content: '';
    position: absolute;
    top: -${NOTCH + 1}px;
    width: ${NOTCH * 2}px;
    height: ${NOTCH * 2}px;
    box-sizing: border-box;
    border: 1px solid ${COLOR.border};
    border-radius: 50%;
    background-color: ${COLOR.white};
  }

  .hero-ticket-stub::before {
    left: -${NOTCH}px;
  }

  .hero-ticket-stub::after {
    right: -${NOTCH}px;
  }

  .hero-ticket-facts {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin: 0;
  }

  .hero-ticket-facts dt {
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 36px;
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: lining-nums;
  }

  .hero-ticket-facts dd {
    margin: 6px 0 0;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.4;
    color: ${COLOR.textSecondary};
  }

  .hero-ticket-values {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 18px;
  }

  .hero-ticket-values li {
    padding: 4px 12px;
    border: 1px solid ${COLOR.border};
    border-radius: ${BUTTON_RADIUS};
    font-size: 13px;
    font-weight: 700;
    white-space: nowrap;
  }

  @keyframes home-rise {
    from {
      opacity: 0;
      transform: translateY(14px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* ---------- Bạn có thể làm gì ---------- */

  .guide-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .guide-card {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 24px;
    border: 1px solid ${COLOR.border};
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.white};
    box-shadow: ${PUBLIC_SOFT_SHADOW};
    transition: transform 0.2s ease, border-color 0.2s ease,
      box-shadow 0.2s ease;
  }

  .guide-card:hover {
    transform: translateY(-3px);
    border-color: ${COLOR.secondary};
    box-shadow: 0 18px 40px ${alpha(COLOR.secondary, 0.16)};
  }

  .guide-card:focus-within {
    border-color: ${COLOR.secondary};
  }

  .guide-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .guide-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background-color: ${COLOR.primary};
  }

  .guide-icon svg {
    font-size: 26px;
  }

  .guide-step {
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 40px;
    font-weight: 700;
    line-height: 1;
    color: ${COLOR.light};
    font-variant-numeric: lining-nums;
  }

  .guide-title {
    ${PUBLIC_HEADING}
    margin-top: 20px;
    font-size: 22px;
    line-height: 1.3;
  }

  .guide-description {
    flex: 1;
    margin: 10px 0 20px;
    font-size: 15px;
    line-height: 1.65;
    color: ${COLOR.textSecondary};
  }

  .guide-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    color: ${COLOR.link};
    font-size: 15px;
    font-weight: 800;
    text-decoration: none;
  }

  /* Cả thẻ bấm được, link vẫn là phần tử nhận focus. */
  .guide-link::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    border-radius: ${PUBLIC_CARD_RADIUS};
  }

  .guide-link:focus-visible {
    outline: none;
  }

  .guide-link:focus-visible::after {
    outline: 3px solid ${COLOR.secondary};
    outline-offset: 2px;
  }

  .guide-link svg {
    font-size: 20px;
    transition: transform 0.2s ease;
  }

  .guide-card:hover .guide-link svg {
    transform: translateX(4px);
  }

  .guide-note {
    max-width: 72ch;
    margin: 20px 0 0;
    padding-left: 14px;
    border-left: 3px solid ${COLOR.primary};
    font-size: 15px;
    line-height: 1.65;
    color: ${COLOR.textSecondary};
  }

  /* ---------- Về VAIO ---------- */

  .about-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }

  .about-intro .section-heading {
    margin-bottom: 18px;
  }

  .about-text {
    margin: 0;
    font-size: 17px;
    line-height: 1.75;
  }

  .about-note {
    margin: 18px 0 0;
    padding: 12px 16px;
    border-radius: ${BORDER_RADIUS};
    background-color: ${TRANSPARENT_COLOR.secondary};
    font-size: 15px;
    line-height: 1.6;
  }

  .goal-list {
    display: flex;
    flex-direction: column;
  }

  .goal-item {
    display: flex;
    gap: 18px;
    padding: 20px 0;
    border-top: 1px solid ${COLOR.border};
  }

  .goal-item:last-of-type {
    border-bottom: 1px solid ${COLOR.border};
  }

  .goal-number {
    flex-shrink: 0;
    width: 52px;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 34px;
    font-weight: 700;
    line-height: 1;
    color: ${COLOR.secondary};
    font-variant-numeric: lining-nums;
  }

  .goal-title {
    ${PUBLIC_HEADING}
    font-size: 21px;
    line-height: 1.3;
  }

  .goal-description {
    margin: 6px 0 0;
    font-size: 15px;
    line-height: 1.6;
    color: ${COLOR.textSecondary};
  }

  /* ---------- Con số ---------- */

  .stats-block {
    position: relative;
    overflow: hidden;
    padding: 32px 24px;
    border-radius: 28px;
    background-color: ${COLOR.primary};
  }

  .stats-block::after {
    content: '';
    position: absolute;
    top: -90px;
    right: -70px;
    width: 240px;
    height: 240px;
    box-sizing: border-box;
    border-radius: 50%;
    border: 36px solid ${alpha(COLOR.white, 0.28)};
    pointer-events: none;
  }

  .stats-title {
    ${PUBLIC_HEADING}
    position: relative;
    max-width: 14ch;
    font-size: clamp(26px, 4.6vw, 38px);
    line-height: 1.2;
  }

  .stats-grid {
    position: relative;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 20px;
    margin: 24px 0 0;
  }

  .stat-item {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
    padding: 18px 0;
    border-top: 1.5px solid ${alpha(COLOR.text, 0.22)};
  }

  .stat-value {
    margin: 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: clamp(46px, 12vw, 68px);
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
    font-variant-numeric: lining-nums;
  }

  .stat-label {
    margin-top: 8px;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.45;
  }

  /* ---------- Hành trình ---------- */

  .journey-list {
    position: relative;
    display: flex;
    flex-direction: column;
  }

  .journey-step {
    position: relative;
    padding: 0 0 28px 36px;
  }

  .journey-step::before {
    content: '';
    position: absolute;
    top: 8px;
    bottom: -8px;
    left: 8px;
    width: 2px;
    background-color: ${COLOR.light};
  }

  .journey-step:last-of-type {
    padding-bottom: 0;
  }

  .journey-step:last-of-type::before {
    display: none;
  }

  .journey-dot {
    position: absolute;
    top: 4px;
    left: 0;
    width: 18px;
    height: 18px;
    box-sizing: border-box;
    border: 3px solid ${COLOR.secondary};
    border-radius: 50%;
    background-color: ${COLOR.white};
  }

  .journey-step-highlight .journey-dot {
    border-color: ${COLOR.text};
    background-color: ${COLOR.primary};
    box-shadow: 0 0 0 6px ${COLOR.primary40};
  }

  .journey-when {
    margin: 0;
    font-size: 14px;
    font-weight: 800;
    letter-spacing: 0.02em;
    color: ${COLOR.link};
    font-variant-numeric: lining-nums tabular-nums;
  }

  .journey-title {
    ${PUBLIC_HEADING}
    margin-top: 4px;
    font-size: 20px;
    line-height: 1.3;
  }

  .journey-description {
    margin: 4px 0 0;
    font-size: 15px;
    line-height: 1.55;
    color: ${COLOR.textSecondary};
  }

  /* ---------- Đơn vị tổ chức ---------- */

  .org-list {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .org-item {
    padding: 22px 22px 24px;
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.background};
    border-top: 4px solid ${COLOR.secondary};
  }

  .org-item:first-of-type {
    border-top-color: ${COLOR.primary};
  }

  .org-role {
    margin: 0;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${COLOR.textSecondary};
  }

  .org-name {
    ${PUBLIC_HEADING}
    margin-top: 10px;
    font-size: 20px;
    line-height: 1.35;
  }

  .org-description {
    margin: 10px 0 0;
    font-size: 15px;
    line-height: 1.6;
    color: ${COLOR.textSecondary};
  }

  /* ---------- Lịch trình ---------- */

  .schedule-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }

  .schedule-intro .section-heading {
    margin-bottom: 20px;
  }

  .schedule-list {
    border: 1px solid ${COLOR.border};
    border-radius: ${PUBLIC_CARD_RADIUS};
    background-color: ${COLOR.white};
    box-shadow: ${PUBLIC_SOFT_SHADOW};
    overflow: hidden;
  }

  .schedule-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
    padding: 18px 20px;
  }

  .schedule-row + .schedule-row {
    border-top: 1px solid ${COLOR.border};
  }

  .schedule-when {
    margin: 0;
    font-size: 14px;
    font-weight: 800;
    color: ${COLOR.link};
    font-variant-numeric: lining-nums tabular-nums;
  }

  .schedule-what {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.5;
  }

  .schedule-time {
    display: inline-block;
    margin: 8px 0 0;
    padding: 2px 10px;
    border-radius: ${BUTTON_RADIUS};
    background-color: ${TRANSPARENT_COLOR.primary};
    font-size: 13px;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
  }

  /* ---------- Liên hệ ---------- */

  .contact-block {
    padding: 28px 20px;
    border: 1px solid ${COLOR.border};
    border-radius: 28px;
    background-color: ${COLOR.white};
  }

  .contact-block .section-heading {
    margin-bottom: 24px;
  }

  .contact-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }

  .contact-card {
    position: relative;
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 68px;
    padding: 12px 16px;
    box-sizing: border-box;
    border: 1px solid ${COLOR.border};
    border-radius: ${BORDER_RADIUS};
    background-color: ${COLOR.background};
    color: ${COLOR.text};
    text-decoration: none;
    transition: border-color 0.15s ease, background-color 0.15s ease;
  }

  .contact-card:hover {
    border-color: ${COLOR.secondary};
    background-color: ${COLOR.white};
  }

  .contact-icon {
    flex-shrink: 0;
    font-size: 24px;
    color: ${COLOR.link};
  }

  .contact-text {
    flex: 1;
    min-width: 0;
  }

  .contact-label {
    display: block;
    font-size: 13px;
    color: ${COLOR.textSecondary};
  }

  .contact-value {
    display: block;
    font-size: 16px;
    font-weight: 800;
    overflow-wrap: anywhere;
  }

  .contact-external {
    flex-shrink: 0;
    font-size: 18px;
    color: ${COLOR.textSecondary};
  }

  /* ---------- Từ 600px ---------- */

  @media (min-width: ${BREAKPOINTS.SM}px) {
    .hero-actions {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
    }

    .hero-meta {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 10px 28px;
    }

    .stats-block {
      padding: 44px 40px;
    }

    .stats-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0 32px;
    }

    .org-list {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .schedule-row {
      grid-template-columns: 200px minmax(0, 1fr);
      gap: 20px;
      align-items: baseline;
      padding: 20px 28px;
    }

    .contact-block {
      padding: 40px;
    }

    .contact-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  /* ---------- Từ 801px ---------- */

  @media (min-width: ${BREAKPOINTS.SMD}px) {
    .home-section {
      padding: 88px 0;
    }

    .home-section-tight {
      padding-top: 0;
    }

    .home-section-last {
      padding-bottom: 0;
    }

    .section-heading {
      margin-bottom: 44px;
    }

    .guide-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
    }

    .guide-card {
      padding: 28px;
    }

    /* Hành trình nằm ngang: đường nối chạy qua các chấm. */
    .journey-list {
      flex-direction: row;
    }

    .journey-step {
      flex: 1;
      min-width: 0;
      padding: 36px 20px 0 0;
    }

    .journey-step::before {
      top: 8px;
      bottom: auto;
      left: 0;
      right: 0;
      width: auto;
      height: 2px;
    }

    .journey-step:last-of-type {
      padding-right: 0;
    }

    .journey-step:last-of-type::before {
      display: block;
      right: auto;
      width: 18px;
    }

    .journey-dot {
      top: 0;
    }

    .schedule-layout {
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
      gap: 56px;
      align-items: start;
    }

    .schedule-intro {
      position: sticky;
      top: 104px;
    }
  }

  /* ---------- Từ 1002px ---------- */

  @media (min-width: ${BREAKPOINTS.MD}px) {
    .hero-inner {
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
      align-items: center;
      gap: 48px;
      padding-top: 72px;
      padding-bottom: 88px;
    }

    .hero-ticket,
    .hero-ticket-shadow {
      max-width: 360px;
    }

    .hero-network {
      top: -48px;
      width: 130%;
      max-width: 520px;
    }

    .about-layout {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 72px;
      align-items: start;
    }

    .stats-block {
      padding: 56px;
    }

    .stats-grid {
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 0 24px;
      margin-top: 36px;
    }

    .stat-value {
      font-size: 60px;
    }

    .contact-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    .contact-card {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
      padding: 18px;
    }

    .contact-external {
      position: absolute;
      top: 18px;
      right: 16px;
    }
  }
`;
