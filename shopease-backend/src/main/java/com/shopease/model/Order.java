package com.shopease.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity @Table(name="orders") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Order {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(name="order_id", nullable=false, unique=true, length=20) private String orderId;
    @Column(name="customer_name", nullable=false, length=100) private String customerName;
    @Column(name="customer_email", nullable=false) private String customerEmail;
    @Column(nullable=false) private String phone;
    @Column(nullable=false) private String address;
    @Column(nullable=false, length=80) private String city;
    @Column(nullable=false, length=80) private String state;
    @Column(nullable=false, length=10) private String pincode;
    @Column(name="payment_method", nullable=false, length=30) private String paymentMethod;
    @Column(name="total_amount", nullable=false) private Double totalAmount;
    @Column(nullable=false, length=20) @Builder.Default private String status = "Confirmed";
    @Column(name="ordered_at") @Builder.Default private LocalDateTime orderedAt = LocalDateTime.now();
    @Column(name="items", columnDefinition="TEXT") private String items;
}
