// src/api/auth.js
import { API, setAccessToken } from "./axios";

export const signin = async (data: { email: string, password: string }) => {
  const res = await API.post("/auth/signin", data);
  setAccessToken(res.data.accessToken);
  return res.data;
};

export const signup = async (data: { name: string, email: string, password: string }) => {
  const res = await API.post("/auth/signup", data);
  setAccessToken(res.data.accessToken);
  return res.data;
};

export const logout = async () => {
  await API.post("/auth/logout");
  setAccessToken(null);
};