package com.sadamini.sales;

import org.springframework.data.jpa.repository.JpaRepository;

public interface SaleRepository extends JpaRepository<Sale, Long> {
    boolean existsByOrderId(String orderId);
}
