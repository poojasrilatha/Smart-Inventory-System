package com.smartinventory.controller;
import com.smartinventory.model.*;
import com.smartinventory.repository.*;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.*;
@RestController @RequestMapping("/api/dashboard") @CrossOrigin(origins="http://localhost:5173")
public class DashboardController {
 private final ProductRepository products; private final SaleRepository sales; private final BatchRepository batches;
 public DashboardController(ProductRepository p,SaleRepository s,BatchRepository b){products=p;sales=s;batches=b;}
 @GetMapping public Map<String,Object> summary(){
  List<Product> ps=products.findAll(); int low=(int)ps.stream().filter(p->p.getQuantity()<=p.getMinimumStock()).count();
  BigDecimal revenue=sales.findAll().stream().map(Sale::getTotal).filter(Objects::nonNull).reduce(BigDecimal.ZERO,BigDecimal::add);
  long batchAlerts=batches.findAll().stream().filter(b->!b.getExpiryDate().isAfter(java.time.LocalDate.now().plusDays(30))).count();
  return Map.of("totalProducts",ps.size(),"totalUnits",ps.stream().mapToInt(Product::getQuantity).sum(),
   "lowStockCount",low,"expiryAlertCount",batchAlerts,"totalRevenue",revenue);
 }
}
