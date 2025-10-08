package in.shubham.billingsoftware.repository;

import in.shubham.billingsoftware.entity.OrderEntity;
import in.shubham.billingsoftware.entity.OrderItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrderItemEntityRepository extends JpaRepository<OrderItemEntity, Long> {



}
