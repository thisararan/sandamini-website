package com.sadamini.auth;

import com.sadamini.auth.dto.LoginRequest;
import com.sadamini.common.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*") // Allow frontend requests
public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/login")
    public ApiResponse<Map<String, Object>> login(@Valid @RequestBody LoginRequest req) {

        return ApiResponse.ok(
                "Login success",
                service.login(req.email(), req.password())
        );
    }
}