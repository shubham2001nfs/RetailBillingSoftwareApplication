package in.shubham.billingsoftware.service;

import in.shubham.billingsoftware.io.UserRequest;
import in.shubham.billingsoftware.io.UserResponse;

import java.util.List;

public interface UserService {


   UserResponse createUser(UserRequest request);

   String  getUserRole(String email);

   List<UserResponse> readUsers ();

   void deleteUser(String id);

}
