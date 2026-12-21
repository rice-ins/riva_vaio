import { styled } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import { HEADING_FONT_FAMILY } from '@src/styles/config';

export const StyledPageNotFound = styled('div')`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 72px 20px;
  text-align: center;

  .page-not-found-code {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: clamp(72px, 20vw, 120px);
    font-weight: 700;
    line-height: 1;
    color: ${COLOR.text};
  }

  .page-not-found-zero {
    width: 0.72em;
    height: 0.72em;
    border-radius: 50%;
    background-color: ${COLOR.primary};
  }

  .page-not-found-title {
    margin: 8px 0 0;
    font-family: ${HEADING_FONT_FAMILY};
    font-size: 26px;
    font-weight: 700;
    color: ${COLOR.text};
  }

  .page-not-found-description {
    max-width: 44ch;
    margin: 0 0 12px;
    font-size: 16px;
    line-height: 1.6;
    color: ${COLOR.textSecondary};
  }
`;
