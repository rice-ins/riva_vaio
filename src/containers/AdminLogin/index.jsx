import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { TextField, Typography } from '@mui/material';
import { ArrowBackRounded } from '@mui/icons-material';
import Button from '@src/new-components/Button';
import ROUTE from '@src/constants/route';
import actions from '@src/redux/actions';
import { StyledAdminLogin } from './index.style';

const AdminLogin = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { loggingIn } = useSelector((state) => state.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(actions.auth.login(email.trim(), password));
  };

  return (
    <StyledAdminLogin>
      <form className="admin-login-card" onSubmit={handleSubmit}>
        <Typography component="h1" className="admin-login-title">
          {t('adminLogin')}
        </Typography>
        <Typography className="admin-login-description">
          {t('adminLoginDescription')}
        </Typography>
        <TextField
          label={t('email')}
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          fullWidth
        />
        <TextField
          label={t('password')}
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          fullWidth
        />
        <Button type="submit" disabled={loggingIn} fullWidth>
          {t('login')}
        </Button>
        {/* Lối thoát cho người vào nhầm trang đăng nhập. */}
        <Button
          component={Link}
          to={ROUTE.HOME}
          variant="text"
          startIcon={<ArrowBackRounded />}
          className="admin-login-back"
        >
          {t('backToHome')}
        </Button>
      </form>
    </StyledAdminLogin>
  );
};

export default AdminLogin;
