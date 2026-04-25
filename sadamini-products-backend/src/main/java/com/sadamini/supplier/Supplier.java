package com.sadamini.supplier;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name="suppliers")
public class Supplier {
    @Id
    private String id; // SUP-0001

    @Column(nullable=false)
    private String name;

    private String email;
    private String phone;
    private String address;

    private Instant createdAt;
    private Instant updatedAt;

    @PrePersist void prePersist(){ createdAt=Instant.now(); updatedAt=Instant.now(); }
    @PreUpdate  void preUpdate(){ updatedAt=Instant.now(); }

    // getters/setters
    public String getId(){return id;}
    public void setId(String id){this.id=id;}
    public String getName(){return name;}
    public void setName(String name){this.name=name;}
    public String getEmail(){return email;}
    public void setEmail(String email){this.email=email;}
    public String getPhone(){return phone;}
    public void setPhone(String phone){this.phone=phone;}
    public String getAddress(){return address;}
    public void setAddress(String address){this.address=address;}
    public Instant getCreatedAt(){return createdAt;}
    public Instant getUpdatedAt(){return updatedAt;}
}
