import { useEffect, useState } from "react";
import { addReport } from "../services/api";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/dashboard.css";

export default function AddReport(props) {
  const navigate = useNavigate();
  const params = useParams();

  // Support both prop and route param
  const patientId = props.patientId || params.patientId;

  const [tests, setTests] = useState([]);
  const [values, setValues] = useState({});
  const [reportDate, setReportDate] = useState(
    new Date().toISOString().split("T")[0] // auto today
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/reports/tests")
      .then((res) => res.json())
      .then((data) => setTests(data))
      .catch(() => alert("Failed to load tests"));
  }, []);

  const handleChange = (test, value) => {
    setValues((prev) => ({
      ...prev,
      [test.id]: value,
    }));
  };

  const getInputClass = (test, value) => {
    if (!value) return "";

    const num = parseFloat(value);
    if (isNaN(num)) return "";

    if (test.normal_min !== null && test.normal_max !== null) {
      if (num > test.normal_max) return "high";
      if (num < test.normal_min) return "low";
    }

    return "normal";
  };

  const handleSubmit = async () => {
    if (!patientId) {
      alert("Invalid patient ID");
      return;
    }

    if (!reportDate) {
      alert("Please select report date");
      return;
    }

    if (Object.keys(values).length === 0) {
      alert("Please enter at least one test value");
      return;
    }

    try {
      setLoading(true);

      await addReport(patientId, {
        report_date: reportDate,
        results: values,
      });

      alert("Report saved successfully");

      navigate(`/print/${patientId}`);
    } catch (err) {
      console.error(err);
      alert("Error saving report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-container">
      <h2>Add Report</h2>

      <div className="date-section">
        <label>Report Date</label>
        <input
          type="date"
          value={reportDate}
          onChange={(e) => setReportDate(e.target.value)}
          max={new Date().toISOString().split("T")[0]}
        />
      </div>

      <div className="grid">
        {tests.map((test) => (
          <div key={test.id} className="test-card">
            <label>{test.test_name}</label>

            <input
              type="number"
              step="any"
              value={values[test.id] || ""}
              onChange={(e) => handleChange(test, e.target.value)}
              className={getInputClass(test, values[test.id])}
              placeholder="Enter value"
            />

            <small>
              Normal: {test.normal_min} - {test.normal_max} {test.unit}
            </small>
          </div>
        ))}
      </div>

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Saving..." : "Save Report"}
      </button>
    </div>
  );
}
