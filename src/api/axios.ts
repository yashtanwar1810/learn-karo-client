// src/api/axios.js
import axios from "axios";

export const API = axios.create({
  baseURL: "https://learn-karo-server.onrender.com/api/v1",
  withCredentials: true,
});

let accessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

// Attach token
API.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Refresh logic
API.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;

    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;

      try {
        const res = await axios.post(
          "https://learn-karo-server.onrender.com/api/v1/auth/refresh-token",
          {},
          { withCredentials: true }
        );

        setAccessToken(res.data.accessToken);

        original.headers.Authorization = `Bearer ${res.data.accessToken}`;
        return API(original);
      } catch {
        setAccessToken(null);
      }
    }

    return Promise.reject(err);
  }
);