package com.sadamini.customer;

import com.sadamini.common.IdSequenceService;
import com.sadamini.customer.dto.CustomerRequest;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CustomerService {

    private final CustomerRepository repo;
    private final IdSequenceService ids;

    public CustomerService(CustomerRepository repo, IdSequenceService ids) {
        this.repo = repo;
        this.ids = ids;
    }

    public List<Customer> findAll() {
        return repo.findAll();
    }

    public Customer findById(String id) {
        return repo.findById(id).orElseThrow(() -> new EntityNotFoundException("Customer not found: " + id));
    }

    @Transactional
    public Customer create(CustomerRequest req) {
        if (repo.existsByUsernameIgnoreCase(req.username())) {
            throw new IllegalArgumentException("Username already exists: " + req.username());
        }
        Customer c = new Customer();
        c.setId(ids.nextId("CUST", 3));
        c.setUsername(req.username().trim());
        c.setName(req.name().trim());
        c.setEmail(req.email() == null ? "" : req.email().trim());
        c.setPhone1(req.phone1().trim());
        c.setPhone2(req.phone2() == null ? "" : req.phone2().trim());
        c.setAddress(req.address().trim());
        c.setStatus(req.status() == null || req.status().isBlank() ? "Active" : req.status().trim());
        c.setOrdersCount(0);
        return repo.save(c);
    }

    @Transactional
    public Customer update(String id, CustomerRequest req) {
        Customer c = findById(id);

        String newUsername = req.username().trim();
        if (!c.getUsername().equalsIgnoreCase(newUsername) && repo.existsByUsernameIgnoreCase(newUsername)) {
            throw new IllegalArgumentException("Username already exists: " + newUsername);
        }

        c.setUsername(newUsername);
        c.setName(req.name().trim());
        c.setEmail(req.email() == null ? "" : req.email().trim());
        c.setPhone1(req.phone1().trim());
        c.setPhone2(req.phone2() == null ? "" : req.phone2().trim());
        c.setAddress(req.address().trim());
        c.setStatus(req.status() == null || req.status().isBlank() ? c.getStatus() : req.status().trim());

        return repo.save(c);
    }

    public void delete(String id) {
        Customer c = findById(id);
        repo.delete(c);
    }
}
