package com.sadamini.customer;

import com.sadamini.common.ApiResponse;
import com.sadamini.customer.dto.CustomerRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "*") // ✅ frontend / Postman allow
public class CustomerController {

    private final CustomerService service;

    public CustomerController(CustomerService service) {
        this.service = service;
    }

    // GET http://localhost:8080/api/customers
    @GetMapping
    public ApiResponse<List<Customer>> all() {
        return ApiResponse.ok("OK", service.findAll());
    }

    // GET http://localhost:8080/api/customers/{id}
    @GetMapping("/{id}")
    public ApiResponse<Customer> one(@PathVariable String id) {
        return ApiResponse.ok("OK", service.findById(id));
    }

    // POST http://localhost:8080/api/customers
    @PostMapping
    public ApiResponse<Customer> create(@Valid @RequestBody CustomerRequest req) {
        return ApiResponse.ok("Customer created", service.create(req));
    }

    // PUT http://localhost:8080/api/customers/{id}
    @PutMapping("/{id}")
    public ApiResponse<Customer> update(
            @PathVariable String id,
            @Valid @RequestBody CustomerRequest req
    ) {
        return ApiResponse.ok("Customer updated", service.update(id, req));
    }

    // DELETE http://localhost:8080/api/customers/{id}
    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable String id) {
        service.delete(id);
        return ApiResponse.ok("Customer deleted", null);
    }
}
