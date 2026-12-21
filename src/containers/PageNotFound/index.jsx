import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '@src/new-components/Button';
import ROUTE from '@src/constants/route';
import usePageTitle from '@src/hooks/usePageTitle';
import { StyledPageNotFound } from './index.style';

const PageNotFound = () => {
  const { t } = useTranslation();
  usePageTitle(t('pubDocTitle', { page: t('pageNotFound') }));

  return (
    <StyledPageNotFound>
      <p className="page-not-found-code" aria-hidden="true">
        4<span className="page-not-found-zero" />4
      </p>
      <h1 className="page-not-found-title">{t('pageNotFound')}</h1>
      <p className="page-not-found-description">
        {t('pageNotFoundDescription')}
      </p>
      <Button component={Link} to={ROUTE.HOME}>
        {t('backToHome')}
      </Button>
    </StyledPageNotFound>
  );
};

export default PageNotFound;
