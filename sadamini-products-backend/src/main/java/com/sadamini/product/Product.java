package com.sadamini.product;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name="products")
public class Product {
    @Id
    private String id; // PROD-0001

    @Column(nullable=false)
    private String name;

    @Column(nullable=false)
    private String category;

    @Column(nullable=false)
    private String packetSize; // 100g/250g/500g/1kg

    @Column(nullable=false)
    private int quantity; // packets

    @Column(nullable=false)
    private double price;

    @Column(length=2000)
    private String description;

    @Lob
    @Column(columnDefinition="LONGTEXT")
    private String image; // base64 string

    private Instant createdAt;
    private Instant updatedAt;

    @PrePersist void prePersist(){ createdAt=Instant.now(); updatedAt=Instant.now(); }
    @PreUpdate  void preUpdate(){ updatedAt=Instant.now(); }

    // getters/setters
    public String getId(){return id;}
    public void setId(String id){this.id=id;}
    public String getName(){return name;}
    public void setName(String name){this.name=name;}
    public String getCategory(){return category;}
    public void setCategory(String category){this.category=category;}
    public String getPacketSize(){return packetSize;}
    public void setPacketSize(String packetSize){this.packetSize=packetSize;}
    public int getQuantity(){return quantity;}
    public void setQuantity(int quantity){this.quantity=quantity;}
    public double getPrice(){return price;}
    public void setPrice(double price){this.price=price;}
    public String getDescription(){return description;}
    public void setDescription(String description){this.description=description;}
    public String getImage(){return image;}
    public void setImage(String image){this.image=image;}
    public Instant getCreatedAt(){return createdAt;}
    public Instant getUpdatedAt(){return updatedAt;}
}
