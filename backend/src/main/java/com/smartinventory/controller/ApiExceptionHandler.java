package com.smartinventory.controller;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestControllerAdvice
public class ApiExceptionHandler {
 @ExceptionHandler(RuntimeException.class)
 public ResponseEntity<Map<String,String>> handle(RuntimeException e){return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error",e.getMessage()==null?"Request failed":e.getMessage()));}
}
