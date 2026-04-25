package com.sadamini.auth;

import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class AuthService {
    // Demo admin (frontend behavior)
    private static final String ADMIN_EMAIL = "admin@sadamini.com";
    private static final String ADMIN_PASSWORD = "123456";

    public Map<String, Object> login(String email, String password) {
        boolean ok = ADMIN_EMAIL.equalsIgnoreCase(email.trim()) && ADMIN_PASSWORD.equals(password);
        if (!ok) throw new IllegalArgumentException("Invalid credentials");

        // simple token (not JWT) - for demo
        String token = "DEMO-TOKEN-" + System.currentTimeMillis();

        return Map.of(
                "email", ADMIN_EMAIL,
                "role", "ADMIN",
                "token", token
        );
    }
}
