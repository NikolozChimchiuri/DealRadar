package com.dealradar.service;

import com.dealradar.entity.Product;
import com.dealradar.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
public class ScraperService {

    private static final Logger log = LoggerFactory.getLogger(ScraperService.class);
    private static final Pattern PRICE_PATTERN = Pattern.compile("(\\d{1,3}(?:[\\s,]?\\d{3})*(?:\\.\\d{1,2})?)");

    private final ProductRepository productRepository;
    private final ProductService productService;

    @Scheduled(fixedRate = 6 * 60 * 60 * 1000)
    public void scheduledPriceCheck() {
        log.info("Starting scheduled price check...");
        List<Product> products = productRepository.findAll();
        for (Product product : products) {
            try {
                scrapeAndUpdate(product);
            } catch (Exception e) {
                log.warn("Failed to scrape product id={}: {}", product.getId(), e.getMessage());
            }
        }
    }

    public Product scrapeAndUpdate(Product product) throws Exception {
        Document doc = Jsoup.connect(product.getUrl())
                .userAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                .timeout(10000)
                .get();

        BigDecimal currentPrice = extractPrice(doc, "[itemprop=price], .price, .product-price, .current-price");
        BigDecimal originalPrice = extractPrice(doc, ".old-price, .original-price, .price-old, del");

        if (currentPrice != null) {
            if (originalPrice == null || originalPrice.compareTo(currentPrice) < 0) {
                originalPrice = currentPrice;
            }
            return productService.updatePrice(product.getId(), currentPrice, originalPrice);
        }
        return product;
    }

    private BigDecimal extractPrice(Document doc, String cssSelector) {
        var el = doc.selectFirst(cssSelector);
        if (el == null) return null;

        String raw = el.hasAttr("content") ? el.attr("content") : el.text();
        Matcher matcher = PRICE_PATTERN.matcher(raw.replace("\u00a0", " "));
        if (matcher.find()) {
            String normalized = matcher.group(1).replace(" ", "").replace(",", "");
            try {
                return new BigDecimal(normalized);
            } catch (NumberFormatException ignored) {
                return null;
            }
        }
        return null;
    }
}