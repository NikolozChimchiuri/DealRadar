import { apiRequest } from "./api-client";

export const paymentService = {
  async createCheckout(
    plan: "pro" | "business",
    lang: "ka" | "en" = "ka",
    email?: string
  ): Promise<{ checkoutUrl?: string; redirectUrl?: string; orderId?: string }> {
    return apiRequest<{ checkoutUrl?: string; redirectUrl?: string; orderId?: string }>("/payments/create-checkout", {
      method: "POST",
      body: JSON.stringify({ plan, lang, email: email || "" }),
    });
  },
};
