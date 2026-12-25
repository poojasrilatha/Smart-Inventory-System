package com.smartinventory.repository;
import com.smartinventory.model.Batch;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
public interface BatchRepository extends JpaRepository<Batch,Long> {
 List<Batch> findByExpiryDateLessThanEqualOrderByExpiryDateAsc(LocalDate date);
 List<Batch> findByExpiryDateBetweenOrderByExpiryDateAsc(LocalDate from, LocalDate to);
 List<Batch> findByProductId(Long productId);
}
