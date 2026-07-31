function AppointmentForm({
  appointment,
  setAppointment,
  saveAppointment,
  editing,
  doctors,
  patients,
}) {
  return (
    <div className="card shadow-lg border-0 rounded-4 mb-4 p-4">

      <div className="row g-3">

        {/* Date */}
        <div className="col-md-2">
          <label className="form-label fw-semibold">
            Date
          </label>

          <input
            type="date"
            className="form-control"
            value={appointment.appointmentDate}
            onChange={(e) =>
              setAppointment({
                ...appointment,
                appointmentDate: e.target.value,
              })
            }
          />
        </div>

        {/* Time */}
        <div className="col-md-2">
          <label className="form-label fw-semibold">
            Time
          </label>

          <input
            type="time"
            className="form-control"
            value={appointment.appointmentTime}
            onChange={(e) =>
              setAppointment({
                ...appointment,
                appointmentTime: e.target.value,
              })
            }
          />
        </div>

        {/* Doctor */}
        <div className="col-md-3">
          <label className="form-label fw-semibold">
            Doctor
          </label>

          <select
            className="form-select"
            value={appointment.doctor.id}
            onChange={(e) =>
              setAppointment({
                ...appointment,
                doctor: {
                  id: e.target.value,
                },
              })
            }
          >
            <option value="">Select Doctor</option>

            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.name}
              </option>
            ))}
          </select>
        </div>

        {/* Patient */}
        <div className="col-md-3">
          <label className="form-label fw-semibold">
            Patient
          </label>

          <select
            className="form-select"
            value={appointment.patient.id}
            onChange={(e) =>
              setAppointment({
                ...appointment,
                patient: {
                  id: e.target.value,
                },
              })
            }
          >
            <option value="">Select Patient</option>

            {patients.map((patient) => (
              <option key={patient.id} value={patient.id}>
                {patient.name}
              </option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div className="col-md-2">
          <label className="form-label fw-semibold">
            Status
          </label>

          <select
            className="form-select"
            value={appointment.status}
            onChange={(e) =>
              setAppointment({
                ...appointment,
                status: e.target.value,
              })
            }
          >
            <option>Pending</option>
            <option>Confirmed</option>
            <option>Cancelled</option>
          </select>
        </div>

      </div>

      <div className="mt-4 text-end">

        <button
          className={`btn ${
            editing ? "btn-warning" : "btn-success"
          } px-4`}
          onClick={saveAppointment}
        >
          {editing ? (
            <>
              <i className="bi bi-pencil-square me-2"></i>
              Update Appointment
            </>
          ) : (
            <>
              <i className="bi bi-plus-circle me-2"></i>
              Add Appointment
            </>
          )}
        </button>

      </div>

    </div>
  );
}

export default AppointmentForm;