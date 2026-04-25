package com.sadamini.order;

import com.sadamini.common.ApiResponse;
import com.sadamini.order.dto.OrderRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService service;
    public OrderController(OrderService service) { this.service = service; }

    @GetMapping
    public ApiResponse<List<Order>> all(){ return ApiResponse.ok("OK", service.all()); }

    @GetMapping("/{id}")
    public ApiResponse<Order> one(@PathVariable String id){ return ApiResponse.ok("OK", service.one(id)); }

    @PostMapping
    public ApiResponse<Order> create(@Valid @RequestBody OrderRequest req){
        return ApiResponse.ok("Order created", service.create(req));
    }

    @PutMapping("/{id}")
    public ApiResponse<Order> update(@PathVariable String id, @Valid @RequestBody OrderRequest req){
        return ApiResponse.ok("Order updated", service.update(id, req));
    }

    @PatchMapping("/{id}/status")
    public ApiResponse<Order> changeStatus(@PathVariable String id, @RequestBody Map<String,String> body){
        String status = body.getOrDefault("status", "").trim();
        if (status.isBlank()) throw new IllegalArgumentException("status is required");
        return ApiResponse.ok("Status updated", service.changeStatus(id, status));
    }

    @PatchMapping("/{id}/cancel")
    public ApiResponse<Order> cancel(@PathVariable String id){
        return ApiResponse.ok("Order cancelled", service.cancel(id));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable String id){
        service.delete(id);
        return ApiResponse.ok("Order deleted", null);
    }
}
