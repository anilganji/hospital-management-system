package com.hospital.dto;

public class DashboardResponse {

    private long totalDoctors;
    private long totalPatients;
    private long totalAppointments;
    private long confirmedAppointments;
    private long cancelledAppointments;
    private long pendingAppointments;

    public DashboardResponse() {
    }

    public DashboardResponse(long totalDoctors,
                             long totalPatients,
                             long totalAppointments,
                             long confirmedAppointments,
                             long cancelledAppointments,
                             long pendingAppointments) {

        this.totalDoctors = totalDoctors;
        this.totalPatients = totalPatients;
        this.totalAppointments = totalAppointments;
        this.confirmedAppointments = confirmedAppointments;
        this.cancelledAppointments = cancelledAppointments;
        this.pendingAppointments = pendingAppointments;
    }

    public long getTotalDoctors() {
        return totalDoctors;
    }

    public void setTotalDoctors(long totalDoctors) {
        this.totalDoctors = totalDoctors;
    }

    public long getTotalPatients() {
        return totalPatients;
    }

    public void setTotalPatients(long totalPatients) {
        this.totalPatients = totalPatients;
    }

    public long getTotalAppointments() {
        return totalAppointments;
    }

    public void setTotalAppointments(long totalAppointments) {
        this.totalAppointments = totalAppointments;
    }

    public long getConfirmedAppointments() {
        return confirmedAppointments;
    }

    public void setConfirmedAppointments(long confirmedAppointments) {
        this.confirmedAppointments = confirmedAppointments;
    }

    public long getCancelledAppointments() {
        return cancelledAppointments;
    }

    public void setCancelledAppointments(long cancelledAppointments) {
        this.cancelledAppointments = cancelledAppointments;
    }

    public long getPendingAppointments() {
        return pendingAppointments;
    }

    public void setPendingAppointments(long pendingAppointments) {
        this.pendingAppointments = pendingAppointments;
    }
}
