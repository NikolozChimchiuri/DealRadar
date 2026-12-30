package com.dealradar.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Value("${bog.client.id:}")
    private String clientId;

    @Value("${bog.client.secret:}")
    private String clientSecret;

    @Value("${bog.sandbox.mock:true}")
    private boolean mockMode;

    private final RestTemplate restTemplate = new RestTemplate();

    private String getAccessToken() {
        String auth = clientId + ":" + clientSecret;
        String encodedAuth = Base64.getEncoder().encodeToString(auth.getBytes(StandardCharsets.UTF_8));

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);
        headers.set("Authorization", "Basic " + encodedAuth);

        MultiValueMap body = new LinkedMultiValueMap();
        body.add("grant_type", "client_credentials");

        HttpEntity entity = new HttpEntity(body, headers);

        ResponseEntity response = restTemplate.exchange(
                "https://oauth2-sandbox.bog.ge/auth/realms/bog/protocol/openid-connect/token",
                HttpMethod.POST,
                entity,
                Map.class
        );

        Map responseBody = (Map) response.getBody();
        if (responseBody == null || !responseBody.containsKey("access_token")) {
            throw new RuntimeException("Failed to retrieve BOG access token");
        }
        return String.valueOf(responseBody.get("access_token"));
    }

    @PostMapping("/create-checkout")
    public ResponseEntity createCheckout(@RequestBody Map request) {
        String plan = String.valueOf(request.getOrDefault("plan", "pro")).toLowerCase();
        String orderId = "DR-" + plan.toUpperCase() + "-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        double amount = "business".equals(plan) ? 79.0 : 25.0;

        if (mockMode) {
            String mockRedirectUrl = "http://localhost:3000/mock-checkout?orderId=" + orderId + "&plan=" + plan + "&amount=" + amount;
            return ResponseEntity.ok(Map.of(
                    "checkoutUrl", mockRedirectUrl,
                    "orderId", orderId
            ));
        }

        try {
            String token = getAccessToken();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(token);

            Map basketItem = new HashMap();
            basketItem.put("product_id", plan);
            basketItem.put("description", "DealRadar " + plan.toUpperCase() + " Plan");
            basketItem.put("quantity", 1);
            basketItem.put("unit_price", amount);

            Map purchaseUnits = new HashMap();
            purchaseUnits.put("currency", "GEL");
            purchaseUnits.put("total_amount", amount);
            purchaseUnits.put("basket", List.of(basketItem));

            Map redirectUrls = new HashMap();
            redirectUrls.put("success", "http://localhost:3000/dashboard?payment=success&orderId=" + orderId);
            redirectUrls.put("fail", "http://localhost:3000/pricing?payment=fail");

            Map payload = new HashMap();
            payload.put("callback_url", "http://localhost:8080/api/payments/callback");
            payload.put("external_order_id", orderId);
            payload.put("purchase_units", purchaseUnits);
            payload.put("redirect_urls", redirectUrls);

            HttpEntity entity = new HttpEntity(payload, headers);

            ResponseEntity response = restTemplate.exchange(
                    "https://api.bog.ge/payments/v1/ecommerce/orders",
                    HttpMethod.POST,
                    entity,
                    Map.class
            );

            Map responseBody = (Map) response.getBody();
            if (responseBody == null || !responseBody.containsKey("_links")) {
                return ResponseEntity.internalServerError().body(Map.of("message", "Invalid response from BOG"));
            }

            Map links = (Map) responseBody.get("_links");
            Map redirect = (Map) links.get("redirect");
            String redirectUrl = String.valueOf(redirect.get("href"));

            return ResponseEntity.ok(Map.of(
                    "checkoutUrl", redirectUrl,
                    "orderId", orderId
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of(
                    "message", "BOG Checkout error: " + e.getMessage()
            ));
        }
    }
}
