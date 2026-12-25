package com.smartinventory.controller;
import com.smartinventory.model.Product;
import com.smartinventory.repository.ProductRepository;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/products")
@CrossOrigin(origins="http://localhost:5173")
public class ProductController {
 private final ProductRepository repo;
 public ProductController(ProductRepository repo){this.repo=repo;}
 @GetMapping public List<Product> all(){return repo.findAll();}
 @GetMapping("/{id}") public Product one(@PathVariable Long id){return repo.findById(id).orElseThrow(()->new RuntimeException("Product not found"));}
 @PostMapping public ResponseEntity<Product> create(@Valid @RequestBody Product p){p.setId(null);return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(p));}
 @PutMapping("/{id}") public Product update(@PathVariable Long id,@Valid @RequestBody Product p){Product old=one(id);old.setName(p.getName());old.setSku(p.getSku());old.setCategory(p.getCategory());old.setPrice(p.getPrice());old.setQuantity(p.getQuantity());old.setMinimumStock(p.getMinimumStock());return repo.save(old);}
 @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id){repo.delete(one(id));return ResponseEntity.noContent().build();}
}
