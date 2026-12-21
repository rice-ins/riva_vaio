import React from 'react';
import Button from '@mui/material/Button';
import { variantMapping } from './variants';

const CommonButton = ({
  children,
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
  startIcon,
  endIcon,
  type = 'button',
  customStyle,
  ...rest
}) => (
  <Button
    sx={{ ...variantMapping[variant], ...customStyle }}
    variant={variant}
    color={color}
    size={size}
    disabled={disabled}
    onClick={onClick}
    startIcon={startIcon}
    endIcon={endIcon}
    type={type}
    {...rest}
  >
    {children}
  </Button>
);

export default CommonButton;
