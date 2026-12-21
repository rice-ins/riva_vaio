// Đoạn CSS dùng chung cho các trang công khai (chèn vào styled template).
import { alpha } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import { BREAKPOINTS, HEADING_FONT_FAMILY } from '@src/styles/config';

export const PUBLIC_MAX_WIDTH = 1160;

// Thẻ lớn (khối nội dung) bo tròn hơn thẻ thường để phân cấp.
export const PUBLIC_CARD_RADIUS = '20px';

export const PUBLIC_CONTAINER = `
  width: 100%;
  max-width: ${PUBLIC_MAX_WIDTH}px;
  margin: 0 auto;
  padding-left: 20px;
  padding-right: 20px;
  box-sizing: border-box;

  @media (min-width: ${BREAKPOINTS.SM}px) {
    padding-left: 32px;
    padding-right: 32px;
  }
`;

export const PUBLIC_EYEBROW = `
  margin: 0;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${COLOR.link};
`;

export const PUBLIC_HEADING = `
  margin: 0;
  font-family: ${HEADING_FONT_FAMILY};
  font-weight: 700;
  color: ${COLOR.text};
  letter-spacing: -0.01em;
  text-wrap: balance;
`;

export const PUBLIC_FOCUS_RING = `
  outline: 3px solid ${COLOR.secondary};
  outline-offset: 2px;
`;

export const PUBLIC_SOFT_SHADOW = `0 1px 2px ${alpha(
  COLOR.text,
  0.04,
)}, 0 12px 32px ${alpha(COLOR.text, 0.06)}`;
