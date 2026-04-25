package com.sadamini.customer;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CustomerRepository extends JpaRepository<Customer, String> {
    boolean existsByUsernameIgnoreCase(String username);
    Optional<Customer> findByUsernameIgnoreCase(String username);
}
