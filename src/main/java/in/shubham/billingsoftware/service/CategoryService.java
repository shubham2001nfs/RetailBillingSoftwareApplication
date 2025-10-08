package in.shubham.billingsoftware.service;

import in.shubham.billingsoftware.io.CategoryRequest;
import in.shubham.billingsoftware.io.CategoryResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface CategoryService {


     CategoryResponse add(CategoryRequest request , MultipartFile file);
     List<CategoryResponse> read();

     void delete(String categoryId);

}
