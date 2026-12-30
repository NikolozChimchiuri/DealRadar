package com.dealradar.repository;

import com.dealradar.entity.UserTrackedProduct;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UserTrackedProductRepository extends JpaRepository<UserTrackedProduct, Long> {
    List<UserTrackedProduct> findByUserId(Long userId);
    Optional<UserTrackedProduct> findByUserIdAndProductId(Long userId, Long productId);
    boolean existsByUserIdAndProductId(Long userId, Long productId);
}