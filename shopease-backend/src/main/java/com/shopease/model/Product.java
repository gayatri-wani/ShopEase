package com.shopease.model;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name="products") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Product {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false, length=150) private String name;
    @Column(nullable=false) private Double price;
    @Column(nullable=false, length=100) private String category;
    @Column(name="image_path", length=255) private String imagePath;
    @Column(nullable=false, length=20) @Builder.Default private String status = "Active";
}
