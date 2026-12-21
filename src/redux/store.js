import { createStore, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { setUnauthorizedHandler } from '@src/apis/api';
import { ERROR_CODE } from '@src/errors/code';

import rootReducer, { initialState } from './reducer';
import rootSaga from './saga';
import actions from './actions';

const sagaMiddleware = createSagaMiddleware();

const bindMiddleware = (middleware) => {
  if (process.env.NODE_ENV !== 'production') {
    const { composeWithDevTools } = require('redux-devtools-extension'); // eslint-disable-line import/no-extraneous-dependencies, global-require
    return composeWithDevTools(applyMiddleware(...middleware));
  }
  return applyMiddleware(...middleware);
};

function configureStore(preloadedState = initialState) {
  const store = createStore(
    rootReducer,
    preloadedState,
    bindMiddleware([sagaMiddleware]),
  );

  store.runSagaTask = () => {
    store.sagaTask = sagaMiddleware.run(rootSaga);
  };

  store.runSagaTask();

  // Token hết hạn giữa phiên làm việc: đăng xuất, PrivateRoute tự chuyển về
  // trang đăng nhập. Lúc đang verify token khi mở trang (chưa có accessToken
  // trong state) thì saga verify tự xử lý, không báo gì thêm.
  setUnauthorizedHandler(() => {
    if (!store.getState().auth.accessToken) return;
    store.dispatch(actions.auth.logout());
    store.dispatch(
      actions.noti.push({
        severity: 'warning',
        code: ERROR_CODE.UNAUTHORIZED,
      }),
    );
  });
  return store;
}

export default configureStore;
