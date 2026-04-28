package com.shopease.model;
import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name="users") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class User {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false, unique=true, length=50) private String username;
    @Column(nullable=false) private String password;
    @Column(nullable=false, unique=true) private String email;
    @Column(nullable=false, length=20) private String role;
    @Column(nullable=false, length=20) @Builder.Default private String status = "Active";
    @Column(name="joined_date", length=30) @Builder.Default private String joinedDate = java.time.LocalDate.now().toString();
}
