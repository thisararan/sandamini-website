package com.sadamini.supplier;

import com.sadamini.common.ApiResponse;
import com.sadamini.supplier.dto.SupplierRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/suppliers")
public class SupplierController {

    private final SupplierService service;
    public SupplierController(SupplierService service) { this.service = service; }

    @GetMapping
    public ApiResponse<List<Supplier>> all(){ return ApiResponse.ok("OK", service.all()); }

    @GetMapping("/{id}")
    public ApiResponse<Supplier> one(@PathVariable String id){ return ApiResponse.ok("OK", service.one(id)); }

    @PostMapping
    public ApiResponse<Supplier> create(@Valid @RequestBody SupplierRequest req){
        return ApiResponse.ok("Supplier created", service.create(req));
    }

    @PutMapping("/{id}")
    public ApiResponse<Supplier> update(@PathVariable String id, @Valid @RequestBody SupplierRequest req){
        return ApiResponse.ok("Supplier updated", service.update(id, req));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable String id){
        service.delete(id);
        return ApiResponse.ok("Supplier deleted", null);
    }
}
