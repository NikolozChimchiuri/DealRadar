import { apiRequest } from "./api-client";
import type { AuthResponse, LoginPayload, RegisterPayload, User } from "@/types";

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const data = await apiRequest<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (data.token && typeof window !== "undefined") {
      localStorage.setItem("dealradar_token", data.token);
    }
    return data;
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const data = await apiRequest<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (data.token && typeof window !== "undefined") {
      localStorage.setItem("dealradar_token", data.token);
    }
    return data;
  },

  async me(): Promise<User> {
    return apiRequest<User>("/auth/me", { method: "GET" });
  },

  async logout(): Promise<void> {
    try {
      await apiRequest<void>("/auth/logout", { method: "POST" });
    } finally {
      if (typeof window !== "undefined") {
        localStorage.removeItem("dealradar_token");
      }
    }
  },
};
