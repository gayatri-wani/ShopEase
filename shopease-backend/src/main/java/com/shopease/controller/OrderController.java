package com.shopease.controller;

import com.shopease.model.Order;
import com.shopease.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @PostMapping
    public ResponseEntity<Map<String, Object>> placeOrder(@RequestBody Map<String, Object> body) {
        Map<String, Object> response = new HashMap<>();
        try {
            String orderId = "SE" + UUID.randomUUID().toString().replace("-","").substring(0,6).toUpperCase();
            Order order = Order.builder()
                    .orderId(orderId)
                    .customerName(body.getOrDefault("customerName","").toString())
                    .customerEmail(body.getOrDefault("customerEmail","").toString())
                    .phone(body.getOrDefault("phone","").toString())
                    .address(body.getOrDefault("address","").toString())
                    .city(body.getOrDefault("city","").toString())
                    .state(body.getOrDefault("state","").toString())
                    .pincode(body.getOrDefault("pincode","").toString())
                    .paymentMethod(body.getOrDefault("paymentMethod","cod").toString())
                    .totalAmount(Double.parseDouble(body.getOrDefault("totalAmount","0").toString()))
                    .items(body.getOrDefault("items","[]").toString())
                    .status("Confirmed")
                    .orderedAt(LocalDateTime.now())
                    .build();
            Order saved = orderRepository.save(order);
            response.put("success", true);
            response.put("message", "Order placed successfully!");
            response.put("orderId", saved.getOrderId());
            response.put("data",    saved);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Failed: " + e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllOrders() {
        List<Order> orders = orderRepository.findAll();
        Map<String, Object> response = new HashMap<>();
        response.put("success", true); response.put("data", orders); response.put("total", orders.size());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<Map<String, Object>> getOrder(@PathVariable String orderId) {
        Map<String, Object> response = new HashMap<>();
        return orderRepository.findByOrderId(orderId)
                .map(o -> { response.put("success", true); response.put("data", o); return ResponseEntity.ok(response); })
                .orElseGet(() -> { response.put("success", false); response.put("message", "Order not found"); return ResponseEntity.status(404).body(response); });
    }

    @GetMapping("/customer/{email}")
    public ResponseEntity<Map<String, Object>> getByCustomer(@PathVariable String email) {
        List<Order> orders = orderRepository.findByCustomerEmail(email);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true); response.put("data", orders); response.put("total", orders.size());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        List<Order> all = orderRepository.findAll();
        double revenue = all.stream().mapToDouble(o -> o.getTotalAmount() != null ? o.getTotalAmount() : 0).sum();
        Map<String, Object> response = new HashMap<>();
        response.put("success", true); response.put("totalOrders", all.size()); response.put("totalRevenue", revenue);
        return ResponseEntity.ok(response);
    }
}
