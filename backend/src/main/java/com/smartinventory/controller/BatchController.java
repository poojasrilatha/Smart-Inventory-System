package com.smartinventory.controller;
import com.smartinventory.model.*;
import com.smartinventory.repository.*;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.*;
@RestController @RequestMapping("/api/batches") @CrossOrigin(origins="http://localhost:5173")
public class BatchController {
 private final BatchRepository batches; private final ProductRepository products;
 public BatchController(BatchRepository b,ProductRepository p){batches=b;products=p;}
 @GetMapping public List<Batch> all(){return batches.findAll();}
 @GetMapping("/alerts") public Map<String,Object> alerts(){
  LocalDate today=LocalDate.now(), soon=today.plusDays(30);
  return Map.of("expired",batches.findByExpiryDateLessThanEqualOrderByExpiryDateAsc(today),
   "nearExpiry",batches.findByExpiryDateBetweenOrderByExpiryDateAsc(today.plusDays(1),soon));
 }
 @PostMapping public ResponseEntity<Batch> create(@Valid @RequestBody Batch batch){
  Product p=products.findById(batch.getProduct().getId()).orElseThrow(()->new RuntimeException("Product not found"));
  batch.setProduct(p); Batch saved=batches.save(batch); p.setQuantity(p.getQuantity()+batch.getQuantity());products.save(p);
  return ResponseEntity.status(HttpStatus.CREATED).body(saved);
 }
 @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id){batches.deleteById(id);return ResponseEntity.noContent().build();}
}
