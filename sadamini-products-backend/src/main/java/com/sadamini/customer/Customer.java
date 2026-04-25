package com.sadamini.customer;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name="customers",
        uniqueConstraints = {
                @UniqueConstraint(name="uk_customer_username", columnNames = "username")
        })
public class Customer {

    @Id
    private String id; // CUST-0001

    @Column(nullable=false)
    private String username;

    @Column(nullable=false)
    private String name;

    private String email;

    @Column(nullable=false)
    private String phone1;

    private String phone2;

    @Column(nullable=false, length=500)
    private String address;

    private int ordersCount;

    @Column(nullable=false)
    private String status; // Active / Inactive

    private Instant createdAt;
    private Instant updatedAt;

    @PrePersist
    void prePersist() {
        createdAt = Instant.now();
        updatedAt = Instant.now();
        if (status == null) status = "Active";
    }

    @PreUpdate
    void preUpdate() {
        updatedAt = Instant.now();
    }

    // getters/setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone1() { return phone1; }
    public void setPhone1(String phone1) { this.phone1 = phone1; }

    public String getPhone2() { return phone2; }
    public void setPhone2(String phone2) { this.phone2 = phone2; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public int getOrdersCount() { return ordersCount; }
    public void setOrdersCount(int ordersCount) { this.ordersCount = ordersCount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
}
