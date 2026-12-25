package com.smartinventory.controller;
import com.smartinventory.model.*;
import com.smartinventory.repository.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.*;
@RestController @RequestMapping("/api/sales") @CrossOrigin(origins="http://localhost:5173")
public class SaleController {
 private final SaleRepository sales; private final ProductRepository products;
 public SaleController(SaleRepository s,ProductRepository p){sales=s;products=p;}
 @GetMapping public List<Sale> all(){return sales.findTop20ByOrderBySoldAtDesc();}
 public record SaleRequest(Long productId,int quantity){}
 @PostMapping public ResponseEntity<?> create(@RequestBody SaleRequest req){
  if(req.quantity()<=0)return ResponseEntity.badRequest().body(Map.of("error","Quantity must be greater than zero"));
  Product p=products.findById(req.productId()).orElseThrow(()->new RuntimeException("Product not found"));
  if(p.getQuantity()<req.quantity())return ResponseEntity.badRequest().body(Map.of("error","Insufficient stock"));
  p.setQuantity(p.getQuantity()-req.quantity());products.save(p);
  Sale s=new Sale();s.setProduct(p);s.setQuantity(req.quantity());s.setUnitPrice(p.getPrice());
  s.setTotal(p.getPrice().multiply(BigDecimal.valueOf(req.quantity())));
  return ResponseEntity.status(HttpStatus.CREATED).body(sales.save(s));
 }
}
