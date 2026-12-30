package com.dealradar.service;

import com.dealradar.entity.PriceHistory;
import com.dealradar.entity.Product;
import com.dealradar.repository.PriceHistoryRepository;
import com.dealradar.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final PriceHistoryRepository priceHistoryRepository;

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product getById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found: " + id));
    }

    @Transactional
    public Product createProduct(Product product) {
        product.setCreatedAt(LocalDateTime.now());
        product.setLastCheckedAt(LocalDateTime.now());
        if (product.getOriginalPrice() == null) {
            product.setOriginalPrice(product.getCurrentPrice());
        }
        product.setIsFakeDiscount(false);
        Product saved = productRepository.save(product);

        PriceHistory history = new PriceHistory();
        history.setProduct(saved);
        history.setPrice(saved.getCurrentPrice());
        history.setRecordedAt(LocalDateTime.now());
        priceHistoryRepository.save(history);

        return saved;
    }

    @Transactional
    public Product updatePrice(Long productId, BigDecimal newPrice, BigDecimal originalPrice) {
        Product product = getById(productId);

        List<PriceHistory> historyList = priceHistoryRepository.findByProductIdOrderByRecordedAtDesc(productId);
        boolean isFake = false;

        if (!historyList.isEmpty() && originalPrice != null && originalPrice.compareTo(newPrice) > 0) {
            BigDecimal previousPrice = historyList.get(0).getPrice();
            if (originalPrice.compareTo(previousPrice) > 0 && newPrice.compareTo(previousPrice) >= 0) {
                isFake = true;
            }
        }

        product.setCurrentPrice(newPrice);
        product.setOriginalPrice(originalPrice != null ? originalPrice : newPrice);
        product.setIsFakeDiscount(isFake);
        product.setLastCheckedAt(LocalDateTime.now());
        Product updated = productRepository.save(product);

        PriceHistory history = new PriceHistory();
        history.setProduct(updated);
        history.setPrice(newPrice);
        history.setRecordedAt(LocalDateTime.now());
        priceHistoryRepository.save(history);

        return updated;
    }

    public List<PriceHistory> getPriceHistory(Long productId) {
        return priceHistoryRepository.findByProductIdOrderByRecordedAtDesc(productId);
    }
}