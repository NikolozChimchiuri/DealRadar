package com.dealradar.service;

import com.dealradar.entity.PriceHistory;
import com.dealradar.entity.Product;
import com.dealradar.repository.PriceHistoryRepository;
import com.dealradar.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class PriceAnalysisService {

    private final ProductRepository productRepository;
    private final PriceHistoryRepository priceHistoryRepository;

    public PriceAnalysisService(ProductRepository productRepository,
                                PriceHistoryRepository priceHistoryRepository) {
        this.productRepository = productRepository;
        this.priceHistoryRepository = priceHistoryRepository;
    }

    public boolean isFakeDiscount(Product product) {
        if (product.getOriginalPrice() == null ||
                product.getOriginalPrice().compareTo(product.getCurrentPrice()) <= 0) {
            return false;
        }

        List<PriceHistory> history = priceHistoryRepository
                .findByProductIdOrderByRecordedAtAsc(product.getId());

        if (history.size() < 2) {
            return false;
        }

        BigDecimal sum = BigDecimal.ZERO;
        for (PriceHistory record : history) {
            sum = sum.add(record.getPrice());
        }

        BigDecimal averageHistoricalPrice = sum.divide(
                BigDecimal.valueOf(history.size()), 2, RoundingMode.HALF_UP
        );

        BigDecimal inflatedThreshold = averageHistoricalPrice.multiply(new BigDecimal("1.10"));
        boolean isOriginalPriceInflated = product.getOriginalPrice().compareTo(inflatedThreshold) > 0;

        boolean isCurrentNotLower = product.getCurrentPrice().compareTo(averageHistoricalPrice) >= 0;

        return isOriginalPriceInflated && isCurrentNotLower;
    }

    @Transactional
    public Product recordNewPrice(Long productId, BigDecimal newPrice, BigDecimal originalPrice) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new IllegalArgumentException("Product not found: " + productId));

        product.setCurrentPrice(newPrice);
        product.setOriginalPrice(originalPrice);
        product.setLastCheckedAt(LocalDateTime.now());

        PriceHistory historyEntry = new PriceHistory();
        historyEntry.setProduct(product);
        historyEntry.setPrice(newPrice);
        historyEntry.setRecordedAt(LocalDateTime.now());
        priceHistoryRepository.save(historyEntry);

        boolean fake = isFakeDiscount(product);
        product.setIsFakeDiscount(fake);

        return productRepository.save(product);
    }
}