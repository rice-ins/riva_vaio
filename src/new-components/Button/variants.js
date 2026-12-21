import { COLOR } from '@src/styles/color';
import { BUTTON_RADIUS } from '@src/styles/config';

export const variantMapping = {
  contained: {
    backgroundColor: COLOR.primary,
    color: COLOR.text,
    fontWeight: 700,
    padding: '12px 24px',
    borderRadius: BUTTON_RADIUS,
    boxSizing: 'border-box',
    '&:hover': {
      backgroundColor: COLOR.primaryHover,
    },
    '&:disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
      backgroundColor: COLOR.primary,
      pointerEvents: 'auto',
    },
  },
  outlined: {
    backgroundColor: COLOR.white,
    color: COLOR.text,
    border: `1px solid ${COLOR.border}`,
    padding: '12px 24px',
    borderRadius: BUTTON_RADIUS,
    boxSizing: 'border-box',
    '&:disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
      pointerEvents: 'auto',
    },
  },
  text: {
    backgroundColor: 'transparent',
    color: COLOR.text,
    padding: '12px 24px',
    borderRadius: BUTTON_RADIUS,
    boxSizing: 'border-box',
  },
};
