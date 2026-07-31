function AppointmentTable({
  appointments,
  editAppointment,
  deleteAppointment,
}) {
  const getStatusBadge = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-success";
      case "Pending":
        return "bg-warning text-dark";
      case "Cancelled":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  return (
    <div className="card shadow-lg border-0 rounded-4">

      <div className="card-header bg-primary text-white fw-bold">
        Appointment List
      </div>

      <div className="table-responsive">

        <table className="table table-hover align-middle mb-0">

          <thead className="table-light">

            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Time</th>
              <th>Doctor</th>
              <th>Patient</th>
              <th>Status</th>
              <th width="160">Actions</th>
            </tr>

          </thead>

          <tbody>

            {appointments.length === 0 ? (

              <tr>

                <td
                  colSpan="7"
                  className="text-center text-muted py-4"
                >
                  No Appointments Found
                </td>

              </tr>

            ) : (

              appointments.map((appointment) => (

                <tr key={appointment.id}>

                  <td>{appointment.id}</td>

                  <td>{appointment.appointmentDate}</td>

                  <td>{appointment.appointmentTime}</td>

                  <td>
                    {appointment.doctor
                      ? appointment.doctor.name
                      : "-"}
                  </td>

                  <td>
                    {appointment.patient
                      ? appointment.patient.name
                      : "-"}
                  </td>

                  <td>

                    <span
                      className={`badge ${getStatusBadge(
                        appointment.status
                      )}`}
                    >
                      {appointment.status}
                    </span>

                  </td>

                  <td>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        editAppointment(appointment)
                      }
                    >
                      <i className="bi bi-pencil-square"></i>
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        deleteAppointment(appointment.id)
                      }
                    >
                      <i className="bi bi-trash"></i>
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AppointmentTable;