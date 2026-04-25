package com.sadamini.product;

import com.sadamini.common.ApiResponse;
import com.sadamini.product.dto.ProductRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService service;
    public ProductController(ProductService service) { this.service = service; }

    @GetMapping
    public ApiResponse<List<Product>> all(){ return ApiResponse.ok("OK", service.all()); }

    @GetMapping("/{id}")
    public ApiResponse<Product> one(@PathVariable String id){ return ApiResponse.ok("OK", service.one(id)); }

    @PostMapping
    public ApiResponse<Product> create(@Valid @RequestBody ProductRequest req){
        return ApiResponse.ok("Product created", service.create(req));
    }

    @PutMapping("/{id}")
    public ApiResponse<Product> update(@PathVariable String id, @Valid @RequestBody ProductRequest req){
        return ApiResponse.ok("Product updated", service.update(id, req));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable String id){
        service.delete(id);
        return ApiResponse.ok("Product deleted", null);
    }
}
