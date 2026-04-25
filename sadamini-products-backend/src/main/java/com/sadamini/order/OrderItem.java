package com.sadamini.order;

import jakarta.persistence.Embeddable;

@Embeddable
public class OrderItem {
    private String productId;
    private String name;
    private int quantity;
    private double price;
    private String unit; // optional

    public String getProductId(){return productId;}
    public void setProductId(String productId){this.productId=productId;}
    public String getName(){return name;}
    public void setName(String name){this.name=name;}
    public int getQuantity(){return quantity;}
    public void setQuantity(int quantity){this.quantity=quantity;}
    public double getPrice(){return price;}
    public void setPrice(double price){this.price=price;}
    public String getUnit(){return unit;}
    public void setUnit(String unit){this.unit=unit;}
}
