import { styled } from '@mui/material/styles';
import { COLOR, TRANSPARENT_COLOR } from '@src/styles/color';
import { BORDER_RADIUS } from '@src/styles/config';

export const StyledAdminFileDropzone = styled('div', {
  shouldForwardProp: (prop) =>
    !['dragging', 'disabled', 'compact'].includes(prop),
})`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: ${({ compact }) => (compact ? '20px 16px' : '32px 16px')};
  border: 1.5px dashed
    ${({ dragging }) => (dragging ? COLOR.secondary : COLOR.light)};
  border-radius: ${BORDER_RADIUS};
  background-color: ${({ dragging }) =>
    dragging ? TRANSPARENT_COLOR.secondary : COLOR.background};
  text-align: center;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
  transition: border-color 0.15s, background-color 0.15s;

  &:hover {
    border-color: ${({ disabled }) =>
      disabled ? COLOR.light : COLOR.secondary};
  }

  &:focus-visible {
    outline: 2px solid ${COLOR.secondary};
    outline-offset: 2px;
  }

  .dropzone-input {
    display: none;
  }

  .dropzone-icon {
    font-size: 32px;
    color: ${COLOR.secondary};
  }

  .dropzone-title {
    font-size: 14px;
    font-weight: 600;
    color: ${COLOR.text};
  }

  .dropzone-hint {
    max-width: 60ch;
    font-size: 13px;
    line-height: 1.5;
    color: ${COLOR.textSecondary};
  }
`;
