import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter, Redirect, Switch, Route } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';

import AdminLayout from '@src/containers/AdminLayout';
import PublicLayout from '@src/containers/PublicLayout';
import PageNotFound from '@src/pages/PageNotFound';
import actions from '@src/redux/actions';
import { ACCESS_TOKEN_KEY } from '@src/constants';
import routes from '@src/constants/route';
import PrivateRoute from './PrivateRoute';
import PublicRoute from './PublicRoute';
import appRoutes from './appRoutes';

const publicRoutes = appRoutes.filter((route) => !route.isPrivate);
const adminRoutes = appRoutes.filter((route) => route.isPrivate);
// Trang công khai có layout: true dùng chung một PublicLayout (header + footer)
// để header không mount lại khi chuyển trang. Các trang còn lại (đăng nhập
// admin) render toàn trang.
const layoutRoutes = publicRoutes.filter((route) => route.layout);
const plainRoutes = publicRoutes.filter((route) => !route.layout);

const renderPublicRoute = (route) => (
  <PublicRoute
    key={route.path}
    path={route.path}
    component={route.component}
    exact={route.exact}
    restricted={route.restricted}
  />
);

const AppRouter = () => {
  const dispatch = useDispatch();
  const { verifying } = useSelector((state) => state.auth);

  useEffect(() => {
    const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
    if (accessToken) dispatch(actions.auth.verifyToken(accessToken));
  }, []);

  if (verifying) {
    return (
      <Box
        height="100vh"
        display="flex"
        justifyContent="center"
        alignItems="center"
      >
        <CircularProgress color="primary" />
      </Box>
    );
  }

  return (
    <BrowserRouter>
      <Switch>
        {/* exact: mọi route trong layoutRoutes đều khai báo exact, và "/" không
            exact sẽ nuốt hết các path khác. */}
        <Route exact path={layoutRoutes.map((route) => route.path)}>
          <PublicLayout>
            <Switch>{layoutRoutes.map(renderPublicRoute)}</Switch>
          </PublicLayout>
        </Route>
        {/* Trang đăng ký vòng 2 đã bỏ: link cũ (kèm ?sbd=) về trang tra cứu. */}
        <Route
          exact
          path="/dang-ky"
          render={({ location }) => (
            <Redirect
              to={{ pathname: routes.LOOKUP, search: location.search }}
            />
          )}
        />
        {plainRoutes.map(renderPublicRoute)}
        {/* Mọi trang admin dùng chung một AdminLayout để sidebar không
            mount lại khi chuyển trang. Path không exact: /admin/<bất kỳ>
            chưa khai báo sẽ ra trang 404 bên trong layout admin. */}
        <PrivateRoute path={adminRoutes.map((route) => route.path)}>
          <AdminLayout>
            <Switch>
              {adminRoutes.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  component={route.component}
                  exact={route.exact}
                />
              ))}
              <Route component={PageNotFound} />
            </Switch>
          </AdminLayout>
        </PrivateRoute>
        <Route>
          <PublicLayout>
            <PageNotFound />
          </PublicLayout>
        </Route>
      </Switch>
    </BrowserRouter>
  );
};

export default AppRouter;
