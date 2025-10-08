package in.shubham.billingsoftware.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import in.shubham.billingsoftware.io.CategoryRequest;
import in.shubham.billingsoftware.io.CategoryResponse;
import in.shubham.billingsoftware.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class CategoryController {


    private final CategoryService categoryservice;


    @PostMapping("/admin/categories")
    @ResponseStatus(HttpStatus.CREATED)
    public CategoryResponse addCategory(@RequestPart("category") String categoryString,
                                        @RequestPart("file")MultipartFile file) {

        ObjectMapper objectMapper = new ObjectMapper();
        CategoryRequest request = null;

        try {
          request = objectMapper.readValue(categoryString,CategoryRequest.class);
            return categoryservice.add(request,file);

        }
        catch(JsonProcessingException ex){

            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Exception occured while parsing the json:"+ex.getMessage());

        }
    }


    @GetMapping("/categories")
    public List<CategoryResponse> fetchCategories(){

        return categoryservice.read();

    }

    @ResponseStatus(HttpStatus.NO_CONTENT)
    @DeleteMapping("/admin/categories/{categoryId}")
    public void remove(@PathVariable String categoryId){

        try{

            categoryservice.delete(categoryId);

        }

        catch(Exception e){


            throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Category not found:"+e.getMessage());



        }



    }

}







