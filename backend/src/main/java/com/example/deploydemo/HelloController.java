
package com.example.deploydemo;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class HelloController {

 @GetMapping("/message")
 public String message(){
  return "Backend API is running successfully";
 }
}
