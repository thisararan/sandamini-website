package com.sadamini.sales;

import com.sadamini.common.ApiResponse;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sales")
public class SaleController {

    private final SaleService service;
    public SaleController(SaleService service) { this.service = service; }

    @GetMapping
    public ApiResponse<List<Sale>> all(){
        return ApiResponse.ok("OK", service.all());
    }
}
