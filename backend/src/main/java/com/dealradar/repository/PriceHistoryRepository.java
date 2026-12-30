package com.dealradar.repository;

import com.dealradar.entity.PriceHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PriceHistoryRepository extends JpaRepository<PriceHistory, Long> {
    List<PriceHistory> findByProductIdOrderByRecordedAtDesc(Long productId);
    List<PriceHistory> findByProductIdOrderByRecordedAtAsc(Long productId);
}