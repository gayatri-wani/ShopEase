package com.shopease.repository;
import com.shopease.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategory(String category);
    List<Product> findByStatus(String status);
    List<Product> findByCategoryAndStatus(String category, String status);
    List<Product> findByNameContainingIgnoreCaseAndStatus(String name, String status);
    long countByStatus(String status);
    long countByCategory(String category);
}
