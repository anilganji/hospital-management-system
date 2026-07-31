function PatientForm({
  patient,
  setPatient,
  savePatient,
  editing
}) {
  return (
    <div className="card shadow-lg border-0 rounded-4 mb-4 p-4">

      <div className="row g-3">

        <div className="col-md-4">
          <label className="form-label fw-semibold">
            Patient Name
          </label>

          <input
            type="text"
            className="form-control"
            placeholder="Enter Patient Name"
            value={patient.name}
            onChange={(e) =>
              setPatient({
                ...patient,
                name: e.target.value
              })
            }
          />
        </div>

        <div className="col-md-2">
          <label className="form-label fw-semibold">
            Age
          </label>

          <input
            type="number"
            className="form-control"
            placeholder="Age"
            value={patient.age}
            onChange={(e) =>
              setPatient({
                ...patient,
                age: e.target.value
              })
            }
          />
        </div>

        <div className="col-md-2">
          <label className="form-label fw-semibold">
            Gender
          </label>

          <select
            className="form-select"
            value={patient.gender}
            onChange={(e) =>
              setPatient({
                ...patient,
                gender: e.target.value
              })
            }
          >
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label fw-semibold">
            Phone
          </label>

          <input
            type="text"
            className="form-control"
            placeholder="Phone Number"
            value={patient.phone}
            onChange={(e) =>
              setPatient({
                ...patient,
                phone: e.target.value
              })
            }
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Email
          </label>

          <input
            type="email"
            className="form-control"
            placeholder="Email Address"
            value={patient.email}
            onChange={(e) =>
              setPatient({
                ...patient,
                email: e.target.value
              })
            }
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Disease
          </label>

          <input
            type="text"
            className="form-control"
            placeholder="Disease"
            value={patient.disease || ""}
            onChange={(e) =>
              setPatient({
                ...patient,
                disease: e.target.value
              })
            }
          />
        </div>

      </div>

      <div className="text-end mt-4">

        <button
          className={`btn ${editing ? "btn-warning" : "btn-success"} px-4`}
          onClick={savePatient}
        >
          {editing ? (
            <>
              <i className="bi bi-pencil-square me-2"></i>
              Update Patient
            </>
          ) : (
            <>
              <i className="bi bi-plus-circle me-2"></i>
              Add Patient
            </>
          )}
        </button>

      </div>

    </div>
  );
}

export default PatientForm;