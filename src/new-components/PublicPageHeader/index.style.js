import { styled, alpha } from '@mui/material/styles';
import { COLOR } from '@src/styles/color';
import { BREAKPOINTS } from '@src/styles/config';
import {
  PUBLIC_CONTAINER,
  PUBLIC_EYEBROW,
  PUBLIC_HEADING,
} from '../publicStyle';

export const StyledPublicPageHeader = styled('header')`
  position: relative;
  overflow: hidden;
  background-color: ${COLOR.white};
  border-bottom: 1px solid ${COLOR.border};

  .page-header-shape {
    position: absolute;
    top: -120px;
    right: -80px;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background-color: ${COLOR.primary};
    opacity: 0.9;
    box-shadow: 0 0 0 28px ${alpha(COLOR.primary, 0.18)},
      0 0 0 64px ${alpha(COLOR.secondary, 0.06)};
    pointer-events: none;
  }

  .page-header-inner {
    ${PUBLIC_CONTAINER}
    position: relative;
    padding-top: 40px;
    padding-bottom: 36px;
  }

  .page-header-eyebrow {
    ${PUBLIC_EYEBROW}
    max-width: 62%;
  }

  .page-header-title {
    ${PUBLIC_HEADING}
    margin-top: 10px;
    max-width: 18ch;
    font-size: clamp(30px, 6vw, 46px);
    line-height: 1.15;
  }

  .page-header-description {
    margin: 14px 0 0;
    max-width: 60ch;
    font-size: 16px;
    line-height: 1.65;
    color: ${COLOR.textSecondary};
  }

  @media (min-width: ${BREAKPOINTS.SMD}px) {
    .page-header-shape {
      top: -150px;
      right: 6%;
      width: 360px;
      height: 360px;
    }

    .page-header-inner {
      padding-top: 64px;
      padding-bottom: 56px;
    }

    .page-header-title {
      max-width: 22ch;
    }

    .page-header-description {
      font-size: 17px;
    }
  }
`;
