import axios from "axios";

import { ENV } from "./env.config";
import { tokenStorage } from "../utils/storage.utils";

const api = axios.create({
  baseURL: ENV.API_BASE_URL,

  timeout: ENV.API_TIMEOUT,

  headers: {
    Accept: "application/json",
  },
});


api.interceptors.request.use(
  (config) => {
    const token = tokenStorage.getToken();

    const isLoginRequest = config.url === "/auth/login";

    if (token && !isLoginRequest) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    return response;
  },

  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;

      const isLoginRequest = error.config?.url === "/auth/login";

      if (status === 401 && !isLoginRequest) {
        const currentToken = tokenStorage.getToken();

        const requestToken = error.config?.headers.get("Authorization");

        if (currentToken && requestToken === `Bearer ${currentToken}`) {
          tokenStorage.clear();

          window.dispatchEvent(new Event("auth:unauthorized"));
        }
      }
    }

    return Promise.reject(error);
  },
);

export default api;
