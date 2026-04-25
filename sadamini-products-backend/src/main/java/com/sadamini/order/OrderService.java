package com.sadamini.order;

import com.sadamini.common.IdSequenceService;
import com.sadamini.customer.Customer;
import com.sadamini.customer.CustomerRepository;
import com.sadamini.order.dto.OrderRequest;
import com.sadamini.product.Product;
import com.sadamini.product.ProductRepository;
import com.sadamini.sales.SaleService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository repo;
    private final IdSequenceService ids;
    private final ProductRepository productRepo;
    private final CustomerRepository customerRepo;
    private final SaleService saleService;

    public OrderService(OrderRepository repo, IdSequenceService ids,
                        ProductRepository productRepo, CustomerRepository customerRepo,
                        SaleService saleService) {
        this.repo = repo;
        this.ids = ids;
        this.productRepo = productRepo;
        this.customerRepo = customerRepo;
        this.saleService = saleService;
    }

    public List<Order> all(){ return repo.findAll(); }

    public Order one(String id){
        return repo.findById(id).orElseThrow(() -> new EntityNotFoundException("Order not found: " + id));
    }

    @Transactional
    public Order create(OrderRequest r){
        Order o = new Order();
        o.setId(ids.nextId("ORD", 4));
        o.setCustomerId(r.customerId());
        o.setCustomerName(r.customerName().trim());
        o.setCustomerPhone1(r.customerPhone1().trim());
        o.setAddress(r.address().trim());
        o.setStatus((r.status()==null || r.status().isBlank()) ? "Pending" : r.status().trim());
        o.setDate(Instant.now());

        // items + compute totals + decrease stock
        double total = 0;
        int count = 0;

        for (OrderRequest.OrderItemDto it : r.items()) {
            Product p = productRepo.findById(it.productId())
                    .orElseThrow(() -> new IllegalArgumentException("Product not found: " + it.productId()));

            if (it.quantity() <= 0) throw new IllegalArgumentException("Item quantity must be > 0");
            if (p.getQuantity() < it.quantity()) {
                throw new IllegalArgumentException("Not enough stock for " + p.getId() + " (" + p.getName() + ")");
            }

            // decrease stock
            p.setQuantity(p.getQuantity() - it.quantity());
            productRepo.save(p);

            OrderItem oi = new OrderItem();
            oi.setProductId(it.productId());
            oi.setName(it.name());
            oi.setQuantity(it.quantity());
            oi.setPrice(it.price());
            oi.setUnit(it.unit());

            o.getItems().add(oi);

            total += it.quantity() * it.price();
            count++;
        }

        o.setAmount(total);
        o.setItemsCount(count);

        Order saved = repo.save(o);

        // increment customer ordersCount if customerId exists
        if (saved.getCustomerId() != null && !saved.getCustomerId().isBlank()) {
            customerRepo.findById(saved.getCustomerId()).ifPresent(c -> {
                c.setOrdersCount(c.getOrdersCount() + 1);
                customerRepo.save(c);
            });
        }

        // if created as Completed -> create sale
        if ("Completed".equalsIgnoreCase(saved.getStatus())) {
            saleService.recordSaleFromOrder(saved);
        }

        return saved;
    }

    @Transactional
    public Order update(String id, OrderRequest r){
        Order o = one(id);

        if ("Cancelled".equalsIgnoreCase(o.getStatus()) || "Completed".equalsIgnoreCase(o.getStatus())) {
            throw new IllegalArgumentException("Cannot edit Cancelled/Completed orders.");
        }

        // NOTE: For simplicity, we won't restock/re-deduct on edit. Production system would do diff logic.
        o.setCustomerId(r.customerId());
        o.setCustomerName(r.customerName().trim());
        o.setCustomerPhone1(r.customerPhone1().trim());
        o.setAddress(r.address().trim());

        return repo.save(o);
    }

    @Transactional
    public Order changeStatus(String id, String newStatus){
        Order o = one(id);
        if ("Cancelled".equalsIgnoreCase(o.getStatus())) throw new IllegalArgumentException("Order is cancelled.");

        o.setStatus(newStatus);

        Order saved = repo.save(o);
        if ("Completed".equalsIgnoreCase(newStatus)) {
            saleService.recordSaleFromOrder(saved);
        }
        return saved;
    }

    @Transactional
    public Order cancel(String id){
        Order o = one(id);
        if ("Completed".equalsIgnoreCase(o.getStatus())) throw new IllegalArgumentException("Completed order cannot be cancelled.");

        // restock
        for (OrderItem it : o.getItems()) {
            productRepo.findById(it.getProductId()).ifPresent(p -> {
                p.setQuantity(p.getQuantity() + it.getQuantity());
                productRepo.save(p);
            });
        }

        o.setStatus("Cancelled");
        return repo.save(o);
    }

    public void delete(String id){
        repo.delete(one(id));
    }
}
