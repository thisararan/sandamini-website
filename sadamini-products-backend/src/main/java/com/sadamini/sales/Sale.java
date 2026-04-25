package com.sadamini.sales;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name="sales")
public class Sale {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String orderId;
    private double total;
    private Instant createdAt;

    @PrePersist void prePersist(){ createdAt = Instant.now(); }

    public Long getId(){return id;}
    public String getOrderId(){return orderId;}
    public void setOrderId(String orderId){this.orderId=orderId;}
    public double getTotal(){return total;}
    public void setTotal(double total){this.total=total;}
    public Instant getCreatedAt(){return createdAt;}
}
