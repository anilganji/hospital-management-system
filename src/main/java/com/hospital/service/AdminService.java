package com.hospital.service;

import com.hospital.entity.Admin;
import com.hospital.repository.AdminRepository;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

    private final AdminRepository adminRepository;

    public AdminService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    public boolean login(String username, String password) {

        Admin admin = adminRepository.findByUsername(username).orElse(null);

        if (admin == null) {
            return false;
        }

        return admin.getPassword().equals(password);
    }
}