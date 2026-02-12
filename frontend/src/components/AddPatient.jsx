import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addPatient } from "../services/api";

export default function AddPatient() {
  const navigate = useNavigate();

  const [patient, setPatient] = useState({
    name: "",
    age: "",
    address: "",
    gender: ""
  });

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await addPatient(patient);

      alert("Patient saved successfully");

      // 🔥 Navigate to Add Report page
      navigate(`/add-report/${response.patient_id}`);

    } catch (error) {
      console.error("Patient Save Error:", error);
      alert("Error saving patient");
    }
  };

  return (
    <div className="card">
      <h2>Add Patient</h2>

      <input
        name="name"
        placeholder="Full Name"
        value={patient.name}
        onChange={handleChange}
      />

      <input
        name="age"
        placeholder="Age"
        type="number"
        value={patient.age}
        onChange={handleChange}
      />

      <input
        name="address"
        placeholder="Address"
        value={patient.address}
        onChange={handleChange}
      />

      <select
        name="gender"
        value={patient.gender}
        onChange={handleChange}
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>

      <button onClick={handleSubmit}>Save Patient</button>
    </div>
  );
}
