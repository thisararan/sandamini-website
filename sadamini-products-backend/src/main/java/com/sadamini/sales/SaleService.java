package com.sadamini.sales;

import com.sadamini.order.Order;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SaleService {

    private final SaleRepository repo;
    public SaleService(SaleRepository repo) { this.repo = repo; }

    public List<Sale> all(){ return repo.findAll(); }

    public void recordSaleFromOrder(Order order){
        if (order == null) return;
        if (repo.existsByOrderId(order.getId())) return; // avoid duplicates
        Sale s = new Sale();
        s.setOrderId(order.getId());
        s.setTotal(order.getAmount());
        repo.save(s);
    }
}
