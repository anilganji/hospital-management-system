package com.hospital.service;

import com.hospital.entity.Patient;
import com.hospital.repository.PatientRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PatientService {

    private final PatientRepository repository;

    public PatientService(PatientRepository repository) {
        this.repository = repository;
    }

    public Patient savePatient(Patient patient) {

        if (repository.existsByPhone(patient.getPhone())) {
            throw new RuntimeException("Patient already exists with this phone number.");
        }

        return repository.save(patient);
    }

    public List<Patient> getAllPatients() {
        return repository.findAll();
    }

    public Patient getPatientById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Patient not found with ID : " + id));
    }

    public Patient updatePatient(Long id, Patient patient) {

        Patient existing = getPatientById(id);

        existing.setName(patient.getName());
        existing.setAge(patient.getAge());
        existing.setGender(patient.getGender());
        existing.setDisease(patient.getDisease());
        existing.setPhone(patient.getPhone());

        return repository.save(existing);
    }

    public void deletePatient(Long id) {

        Patient patient = getPatientById(id);

        repository.delete(patient);
    }

    public List<Patient> searchPatients(String name) {
        return repository.findByNameContainingIgnoreCase(name);
    }

    public List<Patient> searchDisease(String disease) {
        return repository.findByDiseaseContainingIgnoreCase(disease);
    }

}