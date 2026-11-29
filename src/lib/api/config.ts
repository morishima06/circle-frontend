// src/lib/api/config.ts

const apiConfig = {
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5001",
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
};

export default apiConfig;
