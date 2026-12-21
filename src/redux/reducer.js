import { combineReducers } from 'redux';
import auth, { initialState as authInitialState } from './auth/reducer';
import noti, { initialState as notiInitialState } from './noti/reducer';
import layout, { initialState as layoutInitialState } from './layout/reducer';

export const initialState = {
  auth: authInitialState,
  noti: notiInitialState,
  layout: layoutInitialState,
};

export default combineReducers({
  auth,
  noti,
  layout,
});
