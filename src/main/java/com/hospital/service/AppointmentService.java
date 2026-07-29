package com.hospital.service;

import com.hospital.entity.Appointment;
import com.hospital.entity.Doctor;
import com.hospital.entity.Patient;
import com.hospital.repository.AppointmentRepository;
import com.hospital.repository.DoctorRepository;
import com.hospital.repository.PatientRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;

    public AppointmentService(AppointmentRepository appointmentRepository,
                              DoctorRepository doctorRepository,
                              PatientRepository patientRepository) {

        this.appointmentRepository = appointmentRepository;
        this.doctorRepository = doctorRepository;
        this.patientRepository = patientRepository;
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public Appointment getAppointmentById(Long id) {

        return appointmentRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Appointment not found"));
    }

    public Appointment saveAppointment(Appointment appointment) {

        Doctor doctor = doctorRepository.findById(
                appointment.getDoctor().getId())
                .orElseThrow(() ->
                        new RuntimeException("Doctor not found"));

        Patient patient = patientRepository.findById(
                appointment.getPatient().getId())
                .orElseThrow(() ->
                        new RuntimeException("Patient not found"));

        appointment.setDoctor(doctor);
        appointment.setPatient(patient);

        return appointmentRepository.save(appointment);
    }

    public Appointment updateAppointment(Long id, Appointment appointment) {

        Appointment existing = getAppointmentById(id);

        Doctor doctor = doctorRepository.findById(
                appointment.getDoctor().getId())
                .orElseThrow(() ->
                        new RuntimeException("Doctor not found"));

        Patient patient = patientRepository.findById(
                appointment.getPatient().getId())
                .orElseThrow(() ->
                        new RuntimeException("Patient not found"));

        existing.setAppointmentDate(appointment.getAppointmentDate());
        existing.setAppointmentTime(appointment.getAppointmentTime());
        existing.setStatus(appointment.getStatus());
        existing.setDoctor(doctor);
        existing.setPatient(patient);

        return appointmentRepository.save(existing);
    }

    public void deleteAppointment(Long id) {

        appointmentRepository.deleteById(id);

    }

}