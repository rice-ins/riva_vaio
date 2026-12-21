import { all, call, put, takeEvery } from 'redux-saga/effects';
import apis from '@src/apis';
import api from '@src/apis/api';
import { ACCESS_TOKEN_KEY } from '@src/constants';
import { getApiError } from '@src/utils/apiError';
import actions from '../actions';

const clearSession = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  delete api.defaults.headers.common.Authorization;
};

function* getUser(accessToken) {
  api.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
  const { status, result: user } = yield apis.account.getMe();
  if (!status) throw new Error();
  return user;
}

function* loginSaga({ email, password }) {
  try {
    const { status, result } = yield apis.account.login({ email, password });
    if (!status) throw new Error();

    const { accessToken } = result;
    const user = yield call(getUser, accessToken);
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);

    yield put(actions.auth.loginSuccess(accessToken, user));
  } catch (error) {
    clearSession();
    yield put(actions.auth.loginFailure());
    // Ưu tiên thông báo tiếng Việt của server (sai mật khẩu, đăng nhập quá
    // nhiều lần...); mất mạng hoặc lỗi lạ thì dùng câu chung.
    const { message } = getApiError(error);
    yield put(
      actions.noti.push({
        severity: 'error',
        message: message || 'loginFailed',
      }),
    );
  }
}

function* verifyTokenSaga({ accessToken }) {
  try {
    const { status } = yield apis.account.verifyToken(accessToken);
    if (!status) throw new Error();

    const user = yield call(getUser, accessToken);
    yield put(actions.auth.verifyTokenSuccess(accessToken, user));
  } catch (error) {
    clearSession();
    yield put(actions.auth.verifyTokenFailure());
  }
}

function* logoutSaga() {
  yield call(clearSession);
}

export default function* rootSaga() {
  yield all([
    takeEvery(actions.auth.actionTypes.LOGIN, loginSaga),
    takeEvery(actions.auth.actionTypes.VERIFY_TOKEN, verifyTokenSaga),
    takeEvery(actions.auth.actionTypes.LOGOUT, logoutSaga),
  ]);
}
