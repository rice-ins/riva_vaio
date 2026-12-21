import { actionTypes } from './actions';

export const initialState = {
  accessToken: null,
  verifying: false,
  loggingIn: false,
  user: {},
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case actionTypes.LOGIN:
      return { ...state, loggingIn: true };

    case actionTypes.LOGIN_SUCCESS: {
      const { accessToken, user } = action;
      return { ...state, loggingIn: false, accessToken, user };
    }

    case actionTypes.LOGIN_FAILURE:
      return { ...state, loggingIn: false };

    case actionTypes.LOGOUT:
      return initialState;

    case actionTypes.VERIFY_TOKEN:
      return { ...state, verifying: true };

    case actionTypes.VERIFY_TOKEN_SUCCESS: {
      const { accessToken, user } = action;
      return { ...state, verifying: false, accessToken, user };
    }

    case actionTypes.VERIFY_TOKEN_FAILURE:
      return { ...state, verifying: false };

    case actionTypes.UPDATE_USER_INFO: {
      const { user } = action;
      return { ...state, user: { ...state.user, ...user } };
    }

    default:
      return state;
  }
};

export default authReducer;
