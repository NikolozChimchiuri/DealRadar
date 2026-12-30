package com.dealradar.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private static final Map<String, Map<String, Object>> USERS = new ConcurrentHashMap<>();

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        String password = body.getOrDefault("password", "");
        String name = body.getOrDefault("name",
                body.getOrDefault("fullName",
                        body.getOrDefault("firstName", "User")));

        if (email.isEmpty() || password.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of(
                    "message", "Email and password are required"
            ));
        }

        if (USERS.containsKey(email)) {
            return ResponseEntity.badRequest().body(Map.of(
                    "message", "User with this email already exists"
            ));
        }

        String token = UUID.randomUUID().toString();
        Map<String, Object> user = Map.of(
                "id", UUID.randomUUID().toString(),
                "name", name,
                "email", email
        );

        USERS.put(email, Map.of(
                "user", user,
                "password", password,
                "token", token
        ));

        return ResponseEntity.ok(Map.of(
                "token", token,
                "user", user,
                "message", "Registered successfully"
        ));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        String password = body.getOrDefault("password", "");

        Map<String, Object> record = USERS.get(email);
        if (record == null || !password.equals(record.get("password"))) {
            return ResponseEntity.status(401).body(Map.of(
                    "message", "Invalid email or password"
            ));
        }

        return ResponseEntity.ok(Map.of(
                "token", record.get("token"),
                "user", record.get("user"),
                "message", "Logged in successfully"
        ));
    }
}
