package com.sadamini.returns;

import com.sadamini.common.ApiResponse;
import com.sadamini.returns.dto.ReturnCreateRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/returns")
public class ReturnController {

    private final ReturnService service;
    public ReturnController(ReturnService service) { this.service = service; }

    @GetMapping
    public ApiResponse<List<ReturnRequestEntity>> all(){
        return ApiResponse.ok("OK", service.all());
    }

    @GetMapping("/{id}")
    public ApiResponse<ReturnRequestEntity> one(@PathVariable String id){
        return ApiResponse.ok("OK", service.one(id));
    }

    @PostMapping
    public ApiResponse<ReturnRequestEntity> create(@Valid @RequestBody ReturnCreateRequest req){
        return ApiResponse.ok("Return requested", service.create(req));
    }

    @PatchMapping("/{id}/approve")
    public ApiResponse<ReturnRequestEntity> approve(@PathVariable String id){
        return ApiResponse.ok("Approved", service.approve(id));
    }

    @PatchMapping("/{id}/reject")
    public ApiResponse<ReturnRequestEntity> reject(@PathVariable String id, @RequestBody Map<String,String> body){
        String note = body.getOrDefault("note", "");
        return ApiResponse.ok("Rejected", service.reject(id, note));
    }

    @PatchMapping("/{id}/refund")
    public ApiResponse<ReturnRequestEntity> refund(@PathVariable String id){
        return ApiResponse.ok("Refunded", service.refund(id));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable String id){
        service.delete(id);
        return ApiResponse.ok("Deleted", null);
    }
}
