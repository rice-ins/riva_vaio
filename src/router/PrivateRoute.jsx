import React from 'react';
import { useSelector } from 'react-redux';
import { Route, Redirect } from 'react-router-dom';

import ROUTE from '@src/constants/route';

// Chưa đăng nhập thì chuyển về trang đăng nhập admin, kèm trang đang mở
// (state.from) để đăng nhập xong quay lại đúng chỗ.
const PrivateRoute = ({ children, ...rest }) => {
  const { accessToken } = useSelector((state) => state.auth);

  return (
    <Route
      {...rest}
      render={({ location }) =>
        accessToken ? (
          children
        ) : (
          <Redirect
            to={{ pathname: ROUTE.ADMIN_LOGIN, state: { from: location } }}
          />
        )
      }
    />
  );
};

export default PrivateRoute;
