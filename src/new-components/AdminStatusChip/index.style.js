import { alpha, styled } from '@mui/material/styles';
import { COLOR, TRANSPARENT_COLOR } from '@src/styles/color';
import { BUTTON_RADIUS } from '@src/styles/config';

// Chữ luôn dùng COLOR.text / textSecondary để đủ tương phản; màu trạng thái
// nằm ở nền nhạt và chấm tròn phía trước.
const TONES = {
  success: { background: TRANSPARENT_COLOR.success, dot: COLOR.success },
  warning: { background: alpha(COLOR.warning, 0.16), dot: COLOR.warning },
  error: { background: TRANSPARENT_COLOR.error, dot: COLOR.error },
  info: { background: alpha(COLOR.secondary, 0.12), dot: COLOR.secondary },
  neutral: { background: COLOR.backgroundDefault, dot: COLOR.textSecondary },
};

const toneOf = ({ tone }) => TONES[tone] || TONES.neutral;

export const StyledAdminStatusChip = styled('span', {
  shouldForwardProp: (prop) => prop !== 'tone',
})`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 10px;
  border-radius: ${BUTTON_RADIUS};
  background-color: ${(props) => toneOf(props).background};
  color: ${COLOR.text};
  font-size: 12px;
  font-weight: 600;
  line-height: 20px;
  white-space: nowrap;

  &::before {
    content: '';
    flex-shrink: 0;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: ${(props) => toneOf(props).dot};
  }

  svg {
    font-size: 14px;
  }
`;
