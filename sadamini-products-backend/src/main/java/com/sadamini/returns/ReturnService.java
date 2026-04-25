package com.sadamini.returns;

import com.sadamini.common.IdSequenceService;
import com.sadamini.order.Order;
import com.sadamini.order.OrderRepository;
import com.sadamini.product.ProductRepository;
import com.sadamini.returns.dto.ReturnCreateRequest;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class ReturnService {

    private final ReturnRepository repo;
    private final IdSequenceService ids;
    private final OrderRepository orderRepo;
    private final ProductRepository productRepo;

    public ReturnService(ReturnRepository repo, IdSequenceService ids,
                         OrderRepository orderRepo, ProductRepository productRepo) {
        this.repo = repo;
        this.ids = ids;
        this.orderRepo = orderRepo;
        this.productRepo = productRepo;
    }

    public List<ReturnRequestEntity> all(){ return repo.findAll(); }

    public ReturnRequestEntity one(String id){
        return repo.findById(id).orElseThrow(() -> new EntityNotFoundException("Return not found: " + id));
    }

    @Transactional
    public ReturnRequestEntity create(ReturnCreateRequest r){
        Order order = orderRepo.findById(r.orderId())
                .orElseThrow(() -> new IllegalArgumentException("Order not found: " + r.orderId()));

        // frontend usually disables return if cancelled etc; backend enforces minimal rules:
        if ("Cancelled".equalsIgnoreCase(order.getStatus())) {
            throw new IllegalArgumentException("Cannot create return for cancelled order.");
        }

        ReturnRequestEntity e = new ReturnRequestEntity();
        e.setId(ids.nextId("RET", 4));
        e.setOrderId(r.orderId());
        e.setCustomerId(r.customerId());
        e.setCustomerName(r.customerName());
        e.setReason(r.reason());
        e.setRestock(r.restock());
        e.setStatus("Requested");
        e.setRequestedAt(Instant.now());

        for (ReturnCreateRequest.Item it : r.items()) {
            if (it.quantity() <= 0) throw new IllegalArgumentException("Return quantity must be > 0");
            ReturnItem ri = new ReturnItem();
            ri.setProductId(it.productId());
            ri.setName(it.name());
            ri.setQuantity(it.quantity());
            ri.setPrice(it.price());
            e.getItems().add(ri);
        }

        return repo.save(e);
    }

    @Transactional
    public ReturnRequestEntity approve(String id){
        ReturnRequestEntity e = one(id);
        if (!"Requested".equalsIgnoreCase(e.getStatus())) {
            throw new IllegalArgumentException("Only Requested returns can be approved.");
        }
        e.setStatus("Approved");
        return repo.save(e);
    }

    @Transactional
    public ReturnRequestEntity reject(String id, String note){
        ReturnRequestEntity e = one(id);
        if (!"Requested".equalsIgnoreCase(e.getStatus())) {
            throw new IllegalArgumentException("Only Requested returns can be rejected.");
        }
        e.setStatus("Rejected");
        e.setRejectionNote(note);
        return repo.save(e);
    }

    @Transactional
    public ReturnRequestEntity refund(String id){
        ReturnRequestEntity e = one(id);
        if (!"Approved".equalsIgnoreCase(e.getStatus())) {
            throw new IllegalArgumentException("Only Approved returns can be refunded.");
        }

        // restock inventory if enabled
        if (e.isRestock()) {
            for (ReturnItem it : e.getItems()) {
                productRepo.findById(it.getProductId()).ifPresent(p -> {
                    p.setQuantity(p.getQuantity() + it.getQuantity());
                    productRepo.save(p);
                });
            }
        }

        e.setStatus("Refunded");
        e.setRefundedAt(Instant.now());
        return repo.save(e);
    }

    public void delete(String id){
        repo.delete(one(id));
    }
}
