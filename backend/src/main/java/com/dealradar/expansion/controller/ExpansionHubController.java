package com.dealradar.expansion.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/expansion")
public class ExpansionHubController {

    @GetMapping("/modules")
    public Map<String, Object> getModules() {
        List<String> modules = List.of(
                "discovery",
                "smart-shopping",
                "insights",
                "price-center",
                "stores-hub",
                "product-lab",
                "community-hub",
                "workspace",
                "data-management",
                "notification-center",
                "account-center",
                "platform"
        );
        return Map.of(
                "status", "ok",
                "defaultLanguage", "en",
                "supportedLanguages", List.of("en", "ka"),
                "moduleCount", modules.size(),
                "modules", modules
        );
    }
}