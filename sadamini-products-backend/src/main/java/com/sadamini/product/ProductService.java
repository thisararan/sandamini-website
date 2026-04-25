package com.sadamini.product;

import com.sadamini.common.IdSequenceService;
import com.sadamini.product.dto.ProductRequest;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {
    private final ProductRepository repo;
    private final IdSequenceService ids;

    public ProductService(ProductRepository repo, IdSequenceService ids) {
        this.repo = repo;
        this.ids = ids;
    }

    public List<Product> all(){ return repo.findAll(); }

    public Product one(String id){
        return repo.findById(id).orElseThrow(() -> new EntityNotFoundException("Product not found: " + id));
    }

    public Product create(ProductRequest r){
        Product p = new Product();
        p.setId(ids.nextId("PROD", 3));
        p.setName(r.name().trim());
        p.setCategory(r.category().trim());
        p.setPacketSize(r.packetSize().trim());
        p.setQuantity(r.quantity());
        p.setPrice(r.price());
        p.setDescription(r.description());
        p.setImage(r.image());
        return repo.save(p);
    }

    public Product update(String id, ProductRequest r){
        Product p = one(id);
        p.setName(r.name().trim());
        p.setCategory(r.category().trim());
        p.setPacketSize(r.packetSize().trim());
        p.setQuantity(r.quantity());
        p.setPrice(r.price());
        p.setDescription(r.description());
        p.setImage(r.image());
        return repo.save(p);
    }

    public void delete(String id){
        repo.delete(one(id));
    }
}
