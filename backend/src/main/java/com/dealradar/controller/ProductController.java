package com.dealradar.controller;

import com.dealradar.entity.PriceHistory;
import com.dealradar.entity.Product;
import com.dealradar.service.ProductService;
import com.dealradar.service.ScraperService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;
    private final ScraperService scraperService;

    @GetMapping
    public ResponseEntity<Object> getAllProducts() {
        List<Product> products = productService.getAllProducts();
        return ResponseEntity.ok(products);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Object> getProductById(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getById(id));
    }

    @PostMapping
    public ResponseEntity<Object> createProduct(@RequestBody Product product) {
        return ResponseEntity.ok(productService.createProduct(product));
    }

    @PostMapping("/{id}/price")
    public ResponseEntity<Object> updatePrice(
            @PathVariable Long id,
            @RequestParam BigDecimal newPrice,
            @RequestParam(required = false) BigDecimal originalPrice
    ) {
        return ResponseEntity.ok(productService.updatePrice(id, newPrice, originalPrice));
    }

    @GetMapping("/{id}/history")
    public ResponseEntity<Object> getPriceHistory(@PathVariable Long id) {
        List<PriceHistory> history = productService.getPriceHistory(id);
        return ResponseEntity.ok(history);
    }

    @PostMapping("/{id}/scrape")
    public ResponseEntity<Object> scrapeProduct(@PathVariable Long id) throws Exception {
        Product product = productService.getById(id);
        return ResponseEntity.ok(scraperService.scrapeAndUpdate(product));
    }
}