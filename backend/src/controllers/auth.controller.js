import { signupService, loginService } from '../services/auth.service.js';
import { clearCookieToken } from '../utils/jwt.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const signup = async (req, res, next) => {
  try {
    const user = await signupService(req.body, res);
    sendSuccess(res, 'Account created successfully', user, null, 201);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const user = await loginService(req.body, res);
    sendSuccess(res, 'Logged in successfully', user);
  } catch (error) {
    next(error);
  }
};

export const logout = (req, res) => {
  clearCookieToken(res);
  sendSuccess(res, 'Logged out successfully');
};

export const getMe = (req, res) => {
  sendSuccess(res, 'Current user fetched', req.user);
};
