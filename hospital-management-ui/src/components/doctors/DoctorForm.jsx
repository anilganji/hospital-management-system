function DoctorForm({ doctor, setDoctor, saveDoctor, editing }) {
  return (
    <div className="card p-4 shadow-sm mb-4">
      <div className="row g-3">

        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Doctor Name"
            value={doctor.name}
            onChange={(e) =>
              setDoctor({ ...doctor, name: e.target.value })
            }
          />
        </div>

        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Specialization"
            value={doctor.specialization}
            onChange={(e) =>
              setDoctor({
                ...doctor,
                specialization: e.target.value,
              })
            }
          />
        </div>

        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Email"
            value={doctor.email}
            onChange={(e) =>
              setDoctor({
                ...doctor,
                email: e.target.value,
              })
            }
          />
        </div>

        <div className="col-md-2">
          <input
            className="form-control"
            placeholder="Phone"
            value={doctor.phone}
            onChange={(e) =>
              setDoctor({
                ...doctor,
                phone: e.target.value,
              })
            }
          />
        </div>

        <div className="col-md-1">
          <button
            className={`btn ${
              editing ? "btn-warning" : "btn-success"
            } w-100`}
            onClick={saveDoctor}
          >
            {editing ? "✓" : "+"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default DoctorForm;