import axios from "axios";

import { getStoredAuthToken } from "@/store/auth-store";

const baseURL =
  process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:5000/api/v1";

export const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getStoredAuthToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
