import axios from "axios";
import applyCaseMiddleware from "axios-case-converter";
import Router from "next/router";

import { getCsrfToken } from "@/api/csrf";
import apiConfig from "@/lib/api/config";

const logError = (error: unknown): void => {
  if (process.env.NODE_ENV !== "production") {
    console.error(error);
  }
};

const client = applyCaseMiddleware(axios.create(apiConfig), {
  ignoreHeaders: true,
});

// Request Interceptor
// Request Interceptor
client.interceptors.request.use((config) => {
  console.log("[API REQUEST]", {
    baseURL: config.baseURL,
    url: config.url,
    method: config.method,
  });

  const method = config.method?.toLowerCase();

  if (["post", "patch", "put", "delete"].includes(method ?? "")) {
    const token = getCsrfToken();

    if (token) {
      config.headers.set("X-CSRF-Token", token);
    }
  }

  return config;
});
// Response Interceptor
client.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const data = error.response?.data?.error;

    logError(error);

    if (status === 401) {
      Router.push("/login");
    }

    return Promise.reject({
      status,
      code: data?.code ?? "UNKNOWN_ERROR",
      message: data?.message ?? "エラーが発生しました",
      ...(data?.fields && { fields: data.fields }),
    });
  },
);

export default client;
