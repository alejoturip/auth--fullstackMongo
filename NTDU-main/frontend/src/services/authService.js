import axios from 'axios';

const API_URL = 'http://localhost:5001/api/auth/';

const register = async (userData) => {
  const response = await axios.post(API_URL + 'register', userData);
  return response.data;
};

const login = async (userData) => {
  const response = await axios.post(API_URL + 'login', userData);
  if (response.data.token) {
    localStorage.setItem('userToken', response.data.token);
    localStorage.setItem('userData', JSON.stringify(response.data.user));
  }
  return response.data;
};

const verifyEmail = async (token) => {
  const response = await axios.get(API_URL + `verify/${token}`);
  return response.data;
};

export const authService = {
  register,
  login,
  verifyEmail
};