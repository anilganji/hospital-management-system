package com.hospital.controller;

import com.hospital.dto.LoginRequest;
import com.hospital.service.AdminService;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class LoginController {

    private final AdminService adminService;

    public LoginController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody LoginRequest request) {

        boolean success = adminService.login(
                request.getUsername(),
                request.getPassword()
        );

        Map<String, Object> response = new HashMap<>();

        if (success) {
            response.put("success", true);
            response.put("message", "Login Successful");
        } else {
            response.put("success", false);
            response.put("message", "Invalid Username or Password");
        }

        return response;
    }
}