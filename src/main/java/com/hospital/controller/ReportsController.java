package com.hospital.controller;

import com.hospital.repository.AppointmentRepository;
import com.hospital.repository.DoctorRepository;
import com.hospital.repository.PatientRepository;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:5173")
public class ReportsController {

    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;

    public ReportsController(DoctorRepository doctorRepository,
                             PatientRepository patientRepository,
                             AppointmentRepository appointmentRepository) {

        this.doctorRepository = doctorRepository;
        this.patientRepository = patientRepository;
        this.appointmentRepository = appointmentRepository;
    }

    @GetMapping
    public Map<String, Long> getReport() {

        Map<String, Long> report = new HashMap<>();

        report.put("Doctors", doctorRepository.count());
        report.put("Patients", patientRepository.count());
        report.put("Appointments", appointmentRepository.count());
        report.put("Confirmed", appointmentRepository.countByStatus("Confirmed"));
        report.put("Pending", appointmentRepository.countByStatus("Pending"));
        report.put("Cancelled", appointmentRepository.countByStatus("Cancelled"));

        return report;
    }
}