package com.smartinventory.model;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
@Entity @Table(name="batches")
public class Batch {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(optional=false) @JoinColumn(name="product_id") private Product product;
 @NotBlank private String batchCode;
 @Min(0) private int quantity;
 @NotNull private LocalDate expiryDate;
 public Batch() {}
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public Product getProduct(){return product;} public void setProduct(Product product){this.product=product;}
 public String getBatchCode(){return batchCode;} public void setBatchCode(String batchCode){this.batchCode=batchCode;}
 public int getQuantity(){return quantity;} public void setQuantity(int quantity){this.quantity=quantity;}
 public LocalDate getExpiryDate(){return expiryDate;} public void setExpiryDate(LocalDate expiryDate){this.expiryDate=expiryDate;}
}
