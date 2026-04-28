package com.shopease.controller;

import com.shopease.model.User;
import com.shopease.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllUsers() {
        List<User> users = userRepository.findAll();
        users.forEach(u -> u.setPassword(""));
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", users);
        response.put("total", users.size());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getById(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        return userRepository.findById(id)
                .map(u -> { u.setPassword(""); response.put("success", true); response.put("data", u); return ResponseEntity.ok(response); })
                .orElseGet(() -> { response.put("success", false); response.put("message", "User not found"); return ResponseEntity.status(404).body(response); });
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> addUser(@RequestBody Map<String, String> body) {
        Map<String, Object> response = new HashMap<>();
        String username = body.get("username");
        String email    = body.get("email");
        String role     = body.getOrDefault("role", "user");
        String password = body.getOrDefault("password", "password123");

        if (userRepository.existsByUsernameIgnoreCase(username)) {
            response.put("success", false);
            response.put("message", "Username already exists");
            return ResponseEntity.status(409).body(response);
        }

        User user = User.builder()
                .username(username).password(password).email(email)
                .role(role).status("Active")
                .joinedDate(java.time.LocalDate.now().toString())
                .build();

        User saved = userRepository.save(user);
        saved.setPassword("");
        response.put("success", true);
        response.put("message", "User added successfully");
        response.put("data", saved);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Map<String, Object>> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        Map<String, Object> response = new HashMap<>();
        return userRepository.findById(id)
                .map(u -> {
                    u.setStatus(body.getOrDefault("status", "Active"));
                    userRepository.save(u); u.setPassword("");
                    response.put("success", true); response.put("message", "Status updated"); response.put("data", u);
                    return ResponseEntity.ok(response);
                })
                .orElseGet(() -> { response.put("success", false); response.put("message", "User not found"); return ResponseEntity.status(404).body(response); });
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteUser(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        return userRepository.findById(id)
                .map(u -> { u.setStatus("Inactive"); userRepository.save(u); response.put("success", true); response.put("message", "User deactivated"); return ResponseEntity.ok(response); })
                .orElseGet(() -> { response.put("success", false); response.put("message", "User not found"); return ResponseEntity.status(404).body(response); });
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        List<User> all = userRepository.findAll();
        Map<String, Object> response = new HashMap<>();
        response.put("success",   true);
        response.put("total",     all.size());
        response.put("active",    all.stream().filter(u -> "Active".equals(u.getStatus())).count());
        response.put("inactive",  all.stream().filter(u -> "Inactive".equals(u.getStatus())).count());
        response.put("admins",    all.stream().filter(u -> "admin".equals(u.getRole())).count());
        response.put("customers", all.stream().filter(u -> "user".equals(u.getRole())).count());
        return ResponseEntity.ok(response);
    }
}
