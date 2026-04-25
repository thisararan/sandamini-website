package com.sadamini.returns;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="returns")
public class ReturnRequestEntity {

    @Id
    private String id; // RET-0001

    private String orderId;
    private String customerId;
    private String customerName;

    private String reason;
    private boolean restock;

    private String status; // Requested / Approved / Rejected / Refunded
    private String rejectionNote;

    private Instant requestedAt;
    private Instant refundedAt;
    private Instant createdAt;
    private Instant updatedAt;

    @ElementCollection
    @CollectionTable(name="return_items", joinColumns=@JoinColumn(name="return_id"))
    private List<ReturnItem> items = new ArrayList<>();

    @PrePersist
    void prePersist(){
        createdAt=Instant.now();
        updatedAt=Instant.now();
        if (requestedAt == null) requestedAt = Instant.now();
        if (status == null) status = "Requested";
    }
    @PreUpdate void preUpdate(){ updatedAt=Instant.now(); }

    // getters/setters
    public String getId(){return id;}
    public void setId(String id){this.id=id;}
    public String getOrderId(){return orderId;}
    public void setOrderId(String orderId){this.orderId=orderId;}
    public String getCustomerId(){return customerId;}
    public void setCustomerId(String customerId){this.customerId=customerId;}
    public String getCustomerName(){return customerName;}
    public void setCustomerName(String customerName){this.customerName=customerName;}
    public String getReason(){return reason;}
    public void setReason(String reason){this.reason=reason;}
    public boolean isRestock(){return restock;}
    public void setRestock(boolean restock){this.restock=restock;}
    public String getStatus(){return status;}
    public void setStatus(String status){this.status=status;}
    public String getRejectionNote(){return rejectionNote;}
    public void setRejectionNote(String rejectionNote){this.rejectionNote=rejectionNote;}
    public Instant getRequestedAt(){return requestedAt;}
    public void setRequestedAt(Instant requestedAt){this.requestedAt=requestedAt;}
    public Instant getRefundedAt(){return refundedAt;}
    public void setRefundedAt(Instant refundedAt){this.refundedAt=refundedAt;}
    public Instant getCreatedAt(){return createdAt;}
    public Instant getUpdatedAt(){return updatedAt;}
    public List<ReturnItem> getItems(){return items;}
    public void setItems(List<ReturnItem> items){this.items=items;}
}
