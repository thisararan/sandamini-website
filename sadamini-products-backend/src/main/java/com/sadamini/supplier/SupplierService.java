package com.sadamini.supplier;

import com.sadamini.common.IdSequenceService;
import com.sadamini.supplier.dto.SupplierRequest;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SupplierService {
    private final SupplierRepository repo;
    private final IdSequenceService ids;

    public SupplierService(SupplierRepository repo, IdSequenceService ids) {
        this.repo = repo;
        this.ids = ids;
    }

    public List<Supplier> all(){ return repo.findAll(); }

    public Supplier one(String id){
        return repo.findById(id).orElseThrow(() -> new EntityNotFoundException("Supplier not found: " + id));
    }

    public Supplier create(SupplierRequest r){
        Supplier s = new Supplier();
        s.setId(ids.nextId("SUP", 3));
        s.setName(r.name().trim());
        s.setEmail(r.email());
        s.setPhone(r.phone());
        s.setAddress(r.address());
        return repo.save(s);
    }

    public Supplier update(String id, SupplierRequest r){
        Supplier s = one(id);
        s.setName(r.name().trim());
        s.setEmail(r.email());
        s.setPhone(r.phone());
        s.setAddress(r.address());
        return repo.save(s);
    }

    public void delete(String id){
        repo.delete(one(id));
    }
}
