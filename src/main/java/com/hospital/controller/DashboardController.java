package com.hospital.controller;

import com.hospital.dto.DashboardResponse;
import com.hospital.repository.AppointmentRepository;
import com.hospital.repository.DoctorRepository;
import com.hospital.repository.PatientRepository;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class DashboardController {

    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;

    public DashboardController(
            DoctorRepository doctorRepository,
            PatientRepository patientRepository,
            AppointmentRepository appointmentRepository) {

        this.doctorRepository = doctorRepository;
        this.patientRepository = patientRepository;
        this.appointmentRepository = appointmentRepository;
    }

    @GetMapping("/api/dashboard")
    public DashboardResponse getDashboard() {

        long doctors = doctorRepository.count();
        long patients = patientRepository.count();
        long appointments = appointmentRepository.count();

        long confirmed = appointmentRepository.countByStatus("Confirmed");
        long cancelled = appointmentRepository.countByStatus("Cancelled");
        long pending = appointmentRepository.countByStatus("Pending");

        return new DashboardResponse(
                doctors,
                patients,
                appointments,
                confirmed,
                cancelled,
                pending
        );
    }
}