package com.shopease.controller;

import com.shopease.model.Product;
import com.shopease.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllProducts() {
        List<Product> products = productRepository.findByStatus("Active");
        Map<String, List<Product>> grouped = new LinkedHashMap<>();
        for (Product p : products) {
            grouped.computeIfAbsent(p.getCategory(), k -> new ArrayList<>()).add(p);
        }
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", grouped);
        response.put("total", products.size());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/all")
    public ResponseEntity<Map<String, Object>> getAllProductsAdmin() {
        List<Product> products = productRepository.findAll();
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", products);
        response.put("total", products.size());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<Map<String, Object>> getByCategory(@PathVariable String category) {
        List<Product> products = productRepository.findByCategoryAndStatus(category, "Active");
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", products);
        response.put("count", products.size());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/search")
    public ResponseEntity<Map<String, Object>> search(@RequestParam String q) {
        List<Product> products = productRepository.findByNameContainingIgnoreCaseAndStatus(q, "Active");
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", products);
        response.put("query", q);
        response.put("count", products.size());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getById(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        return productRepository.findById(id)
                .map(p -> { response.put("success", true); response.put("data", p); return ResponseEntity.ok(response); })
                .orElseGet(() -> { response.put("success", false); response.put("message", "Product not found"); return ResponseEntity.status(404).body(response); });
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> addProduct(@RequestBody Product product) {
        product.setStatus("Active");
        Product saved = productRepository.save(product);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Product added successfully");
        response.put("data", saved);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Map<String, Object>> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        Map<String, Object> response = new HashMap<>();
        return productRepository.findById(id)
                .map(p -> {
                    p.setStatus(body.getOrDefault("status", "Active"));
                    productRepository.save(p);
                    response.put("success", true);
                    response.put("message", "Status updated");
                    response.put("data", p);
                    return ResponseEntity.ok(response);
                })
                .orElseGet(() -> { response.put("success", false); response.put("message", "Product not found"); return ResponseEntity.status(404).body(response); });
    }

    // ── PUT /api/products/{id}/price ─────────────────────────
    // Admin updates price → saved to DB → customers see updated price
    @PutMapping("/{id}/price")
    public ResponseEntity<Map<String, Object>> updatePrice(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        Map<String, Object> response = new HashMap<>();
        return productRepository.findById(id)
                .map(p -> {
                    double newPrice = Double.parseDouble(body.get("price").toString());
                    p.setPrice(newPrice);
                    productRepository.save(p);
                    response.put("success", true);
                    response.put("message", "Price updated to ₹" + (long)newPrice);
                    response.put("data", p);
                    return ResponseEntity.ok(response);
                })
                .orElseGet(() -> { response.put("success", false); response.put("message", "Product not found"); return ResponseEntity.status(404).body(response); });
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteProduct(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        return productRepository.findById(id)
                .map(p -> { p.setStatus("Deleted"); productRepository.save(p); response.put("success", true); response.put("message", "Product removed"); return ResponseEntity.ok(response); })
                .orElseGet(() -> { response.put("success", false); response.put("message", "Not found"); return ResponseEntity.status(404).body(response); });
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        Map<String, Object> response = new HashMap<>();
        Map<String, Long> categoryStats = new LinkedHashMap<>();
        List<String> categories = Arrays.asList("Women's Clothing", "Men's Clothing", "Kids", "Footwear", "Accessories");
        for (String cat : categories) categoryStats.put(cat, productRepository.countByCategory(cat));
        response.put("success", true);
        response.put("totalActive", productRepository.countByStatus("Active"));
        response.put("totalDeleted", productRepository.countByStatus("Deleted"));
        response.put("byCategory", categoryStats);
        return ResponseEntity.ok(response);
    }
}
