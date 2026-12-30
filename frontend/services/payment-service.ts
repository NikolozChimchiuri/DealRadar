import { apiRequest } from "@/lib/api";

export const paymentService = {
  async createCheckout(plan: string) {
    if (typeof window !== "undefined") {
      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("accessToken") ||
        localStorage.getItem("authToken") ||
        localStorage.getItem("jwt");

      if (!token) {
        const selectedPlan = encodeURIComponent(String(plan || "pro").toLowerCase());
        window.location.href = `/register?plan=${selectedPlan}`;
        return { checkoutUrl: `/register?plan=${selectedPlan}`, redirectUrl: `/register?plan=${selectedPlan}` };
      }
    }

    return apiRequest<{ checkoutUrl?: string; redirectUrl?: string; orderId?: string }>("/payments/create-checkout", {
      method: "POST",
      body: JSON.stringify({ plan }),
    });
  },
};
