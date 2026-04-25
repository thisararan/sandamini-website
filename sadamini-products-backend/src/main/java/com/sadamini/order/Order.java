package com.sadamini.order;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="orders")
public class Order {

    @Id
    private String id; // ORD-0001

    private String customerId;
    private String customerName;
    private String customerPhone1;

    @Column(length=500)
    private String address;

    @ElementCollection
    @CollectionTable(name="order_items", joinColumns=@JoinColumn(name="order_id"))
    private List<OrderItem> items = new ArrayList<>();

    private int itemsCount;
    private double amount;

    private Instant date;      // order date
    private String status;     // Pending / Delivery / Completed / Cancelled

    private Instant createdAt;
    private Instant updatedAt;

    @PrePersist
    void prePersist(){
        createdAt=Instant.now();
        updatedAt=Instant.now();
        if (date == null) date = Instant.now();
        if (status == null) status = "Pending";
    }
    @PreUpdate
    void preUpdate(){ updatedAt=Instant.now(); }

    // getters/setters
    public String getId(){return id;}
    public void setId(String id){this.id=id;}
    public String getCustomerId(){return customerId;}
    public void setCustomerId(String customerId){this.customerId=customerId;}
    public String getCustomerName(){return customerName;}
    public void setCustomerName(String customerName){this.customerName=customerName;}
    public String getCustomerPhone1(){return customerPhone1;}
    public void setCustomerPhone1(String customerPhone1){this.customerPhone1=customerPhone1;}
    public String getAddress(){return address;}
    public void setAddress(String address){this.address=address;}
    public List<OrderItem> getItems(){return items;}
    public void setItems(List<OrderItem> items){this.items=items;}
    public int getItemsCount(){return itemsCount;}
    public void setItemsCount(int itemsCount){this.itemsCount=itemsCount;}
    public double getAmount(){return amount;}
    public void setAmount(double amount){this.amount=amount;}
    public Instant getDate(){return date;}
    public void setDate(Instant date){this.date=date;}
    public String getStatus(){return status;}
    public void setStatus(String status){this.status=status;}
    public Instant getCreatedAt(){return createdAt;}
    public Instant getUpdatedAt(){return updatedAt;}
}
