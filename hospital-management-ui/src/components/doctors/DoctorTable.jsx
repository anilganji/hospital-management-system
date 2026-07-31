function DoctorTable({ doctors, editDoctor, deleteDoctor }) {
  return (
    <div className="card shadow-lg border-0 rounded-4">
      <table className="table table-hover align-middle mb-0">
        <thead className="table-primary">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Specialization</th>
            <th>Experience</th>
            <th>Phone</th>
            <th width="180">Action</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((doctor) => (
            <tr key={doctor.id}>
              <td>{doctor.id}</td>
              <td className="fw-bold">{doctor.name}</td>
              <td>{doctor.specialization}</td>
              <td>{doctor.experience}</td>
              <td>{doctor.phone}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editDoctor(doctor)}
                >
                  <i className="bi bi-pencil-square"></i>
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteDoctor(doctor.id)}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DoctorTable;