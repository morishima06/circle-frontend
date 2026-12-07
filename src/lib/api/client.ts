// src/lib/api/client.ts

import axios from "axios";
import applyCaseMiddleware from "axios-case-converter";
import Router from "next/router";

import apiConfig from "@/lib/api/config";

const logError = (error: unknown): void => {
  if (process.env.NODE_ENV !== "production") {
    console.error("[API ERROR]", error);
  }
};

export const getCsrfToken = (): string | undefined => {
  if (typeof document === "undefined") {
    return undefined;
  }

  const cookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith("CSRF-TOKEN="));

  return cookie
    ? decodeURIComponent(cookie.substring("CSRF-TOKEN=".length))
    : undefined;
};

const client = applyCaseMiddleware(axios.create(apiConfig), {
  ignoreHeaders: true,
});

// Request Interceptor
client.interceptors.request.use(
  (config) => {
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

    console.log("[AXIOS REQUEST INTERCEPTOR]", config.url);

    return config;
  },
  (error: unknown) => {
    logError(error);
    return Promise.reject(error);
  },
);

// Response Interceptor
client.interceptors.response.use(
  (response) => {
    console.log("[AXIOS RESPONSE]", {
      url: response.config.url,
      status: response.status,
      data: response.data,
    });

    return response;
  },
  (error: unknown) => {
    if (!axios.isAxiosError(error)) {
      logError(error);
      return Promise.reject(error);
    }

    const status = error.response?.status;
    const data = error.response?.data?.error;

    console.error("[AXIOS ERROR]", {
      url: error.config?.url,
      method: error.config?.method,
      status,
      code: error.code,
      message: error.message,
      response: error.response?.data,
    });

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
