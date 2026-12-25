package com.smartinventory.model;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
@Entity @Table(name="sales")
public class Sale {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(optional=false) private Product product;
 private int quantity;
 private BigDecimal unitPrice;
 private BigDecimal total;
 private LocalDateTime soldAt;
 public Sale() {}
 @PrePersist void onCreate(){ if(soldAt==null) soldAt=LocalDateTime.now(); }
 public Long getId(){return id;} public Product getProduct(){return product;} public void setProduct(Product p){product=p;}
 public int getQuantity(){return quantity;} public void setQuantity(int q){quantity=q;}
 public BigDecimal getUnitPrice(){return unitPrice;} public void setUnitPrice(BigDecimal p){unitPrice=p;}
 public BigDecimal getTotal(){return total;} public void setTotal(BigDecimal t){total=t;}
 public LocalDateTime getSoldAt(){return soldAt;}
}
