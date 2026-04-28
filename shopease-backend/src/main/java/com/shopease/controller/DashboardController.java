package com.shopease.controller;

import com.shopease.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    @Autowired private ProductRepository productRepository;
    @Autowired private UserRepository    userRepository;
    @Autowired private OrderRepository   orderRepository;

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        List<String> categories = Arrays.asList("Women's Clothing","Men's Clothing","Kids","Footwear","Accessories");
        Map<String, Long> categoryStats = new LinkedHashMap<>();
        for (String cat : categories) categoryStats.put(cat, productRepository.countByCategory(cat));

        double totalRevenue = orderRepository.findAll().stream()
                .mapToDouble(o -> o.getTotalAmount() != null ? o.getTotalAmount() : 0).sum();

        Map<String, Object> response = new HashMap<>();
        response.put("success",              true);
        response.put("totalActiveProducts",  productRepository.countByStatus("Active"));
        response.put("totalDeletedProducts", productRepository.countByStatus("Deleted"));
        response.put("categoryStats",        categoryStats);
        response.put("totalUsers",           userRepository.count());
        response.put("activeUsers",          userRepository.findAll().stream().filter(u -> "Active".equals(u.getStatus())).count());
        response.put("totalOrders",          orderRepository.count());
        response.put("totalRevenue",         totalRevenue);
        return ResponseEntity.ok(response);
    }
}
