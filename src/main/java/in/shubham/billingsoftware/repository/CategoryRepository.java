package in.shubham.billingsoftware.repository;

import in.shubham.billingsoftware.entity.CategoryEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;


public interface CategoryRepository extends JpaRepository<CategoryEntity,Long>{



     Optional<CategoryEntity>findByCategoryId(String categoryId);

//"Find a single CategoryEntity where the categoryId field (your UUID string) matches the given input."









    }





