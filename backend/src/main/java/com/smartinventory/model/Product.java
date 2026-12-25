package com.smartinventory.model;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
@Entity @Table(name="products")
public class Product {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank private String name;
 private String sku;
 private String category;
 @NotNull @DecimalMin("0.0") private BigDecimal price;
 @Min(0) private int quantity;
 @Min(0) private int minimumStock;
 public Product() {}
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getName(){return name;} public void setName(String name){this.name=name;}
 public String getSku(){return sku;} public void setSku(String sku){this.sku=sku;}
 public String getCategory(){return category;} public void setCategory(String category){this.category=category;}
 public BigDecimal getPrice(){return price;} public void setPrice(BigDecimal price){this.price=price;}
 public int getQuantity(){return quantity;} public void setQuantity(int quantity){this.quantity=quantity;}
 public int getMinimumStock(){return minimumStock;} public void setMinimumStock(int minimumStock){this.minimumStock=minimumStock;}
}
