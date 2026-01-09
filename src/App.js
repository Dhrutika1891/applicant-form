import { useState } from "react";
import "./App.css";

const emptyApplicant = () => ({
  id: crypto.randomUUID(),
  firstName: "",
  lastName: "",
  mobile: "",
  email: "",
  isPrimary: false,
});

function App() {
  const [applicants, setApplicants] = useState([
    { ...emptyApplicant(), isPrimary: true },
  ]);

  const addApplicant = () => {
    setApplicants([...applicants, emptyApplicant()]);
  };

  const removeApplicant = (id) => {
    if (applicants.length === 1) return;

    const updated = applicants.filter(a => a.id !== id);

    // Ensure one primary remains
    if (!updated.some(a => a.isPrimary)) {
      updated[0].isPrimary = true;
    }

    setApplicants([...updated]);
  };

  const updateField = (id, field, value) => {
    setApplicants(applicants.map(a =>
      a.id === id ? { ...a, [field]: value } : a
    ));
  };

  const setPrimary = (id) => {
    setApplicants(applicants.map(a => ({
      ...a,
      isPrimary: a.id === id,
    })));
  };

  return (
    <div className="container">
      <h1>Applicants</h1>

      {applicants.map((applicant, index) => (
        <div key={applicant.id} className="card">
          <h2>Applicant {index + 1}</h2>

          <label>
            First Name
            <input
              value={applicant.firstName}
              onChange={(e) =>
                updateField(applicant.id, "firstName", e.target.value)
              }
            />
          </label>

          <label>
            Last Name
            <input
              value={applicant.lastName}
              onChange={(e) =>
                updateField(applicant.id, "lastName", e.target.value)
              }
            />
          </label>

          <label>
            Mobile Number
            <input
              value={applicant.mobile}
              onChange={(e) =>
                updateField(applicant.id, "mobile", e.target.value)
              }
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={applicant.email}
              onChange={(e) =>
                updateField(applicant.id, "email", e.target.value)
              }
            />
          </label>

          <label className="primary">
            <input
              type="checkbox"
              checked={applicant.isPrimary}
              onChange={() => setPrimary(applicant.id)}
            />
            Primary Applicant
          </label>

          <button
            disabled={applicants.length === 1}
            onClick={() => removeApplicant(applicant.id)}
          >
            Remove
          </button>
        </div>
      ))}

      <button onClick={addApplicant}>Add Applicant</button>
    </div>
  );
}

export default App;
