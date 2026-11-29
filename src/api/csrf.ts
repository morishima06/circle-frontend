// src/api/csrf.ts

import csrfClient from "@/lib/api/csrfClient";

let csrfToken: string | undefined;
let csrfTokenPromise: Promise<void> | undefined;

export const fetchCsrfToken = (): Promise<void> => {
  if (csrfToken) {
    return Promise.resolve();
  }

  if (!csrfTokenPromise) {
    csrfTokenPromise = csrfClient
      .get<{ csrf_token: string }>("/api/v1/csrf_token")
      .then((response) => {
        csrfToken = response.data.csrf_token;
      })
      .catch((error: unknown) => {
        csrfTokenPromise = undefined;
        throw error;
      });
  }

  return csrfTokenPromise;
};

export const getCsrfToken = (): string | undefined => csrfToken;
