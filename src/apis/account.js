import { RESOURCE } from '@src/constants';
import api from './api';

const login = async ({ email, password }) => {
  const response = await api({
    method: 'POST',
    url: RESOURCE.LOGIN,
    data: { email, password },
  });
  return response;
};

const getMe = async () => {
  const response = await api({
    method: 'GET',
    url: RESOURCE.ME,
  });
  return response;
};

const verifyToken = async (accessToken) => {
  const response = await api({
    method: 'GET',
    url: RESOURCE.VERIFY_TOKEN,
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return response;
};

export { login, getMe, verifyToken };
