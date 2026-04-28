package com.shopease.controller;

import com.shopease.model.User;
import com.shopease.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // Accepts ANY username + password
    // Auto-saves new users to DB on first login
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");
        String role     = request.getOrDefault("role", "user");

        Map<String, Object> response = new HashMap<>();

        if (username == null || username.trim().isEmpty() ||
            password == null || password.trim().isEmpty()) {
            response.put("success", false);
            response.put("message", "Please enter a username and password.");
            return ResponseEntity.status(400).body(response);
        }

        username = username.trim();

        // Check if user already exists
        Optional<User> existingUser = userRepository.findByUsernameIgnoreCase(username);
        User user;

        if (existingUser.isPresent()) {
            user = existingUser.get();
        } else {
            // New user — auto register and save to DB
            user = User.builder()
                    .username(username)
                    .password(password)
                    .email(username.toLowerCase() + "@shopease.com")
                    .role(role)
                    .status("Active")
                    .joinedDate(LocalDate.now().toString())
                    .build();
            user = userRepository.save(user);
        }

        response.put("success",  true);
        response.put("message",  "Login successful");
        response.put("id",       user.getId());
        response.put("username", user.getUsername());
        response.put("email",    user.getEmail());
        response.put("role",     user.getRole());
        response.put("status",   user.getStatus());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/check")
    public ResponseEntity<Map<String, Object>> check() {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "ShopEase API is running!");
        return ResponseEntity.ok(response);
    }
}
