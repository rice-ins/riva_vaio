import React from 'react';
import { useSelector } from 'react-redux';
import { Route, Redirect } from 'react-router-dom';

import ROUTE from '@src/constants/route';

const PublicRoute = ({ component: Component, restricted, ...rest }) => {
  const { accessToken } = useSelector((state) => state.auth);

  return (
    <Route
      {...rest}
      render={(props) => {
        if (accessToken && restricted) {
          const { location } = props;
          const { from } = location.state || {};
          return <Redirect to={from || ROUTE.ADMIN_DASHBOARD} />;
        }
        return <Component {...props} />;
      }}
    />
  );
};

export default PublicRoute;
