import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getReportForPrint } from "../services/api";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "../styles/print.css";

export default function ReportPrint() {
  const { patientId } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const response = await getReportForPrint(patientId);
      setData(response);
    } catch (error) {
      console.error("Error fetching report:", error);
    }
  };

  /* ===============================
     Result Status Logic (H / L)
  ================================ */
  const getResultStatus = (value, min, max) => {
    if (!value || min == null || max == null)
      return { flag: "", arrow: "" };

    const num = parseFloat(value);
    if (isNaN(num)) return { flag: "", arrow: "" };

    if (num < min)
      return { flag: "L", arrow: "↓" };

    if (num > max)
      return { flag: "H", arrow: "↑" };

    return { flag: "", arrow: "" };
  };

  /* ===============================
     Group Results by Section
  ================================ */
  const groupBySection = () => {
    if (!data?.results) return {};

    return data.results.reduce((acc, item) => {
      if (!acc[item.section]) {
        acc[item.section] = [];
      }
      acc[item.section].push(item);
      return acc;
    }, {});
  };

  /* ===============================
     Auto Interpretation
  ================================ */
  const generateInterpretation = () => {
    if (!data?.results) return "";

    let remarks = [];

    data.results.forEach(test => {
      if (!test.normal_min && !test.normal_max) return;

      const value = parseFloat(test.result_value);
      if (isNaN(value)) return;

      if (test.test_name.toLowerCase().includes("sugar") && value > 126)
        remarks.push("High Blood Sugar – Possible Diabetes");

      if (test.test_name.toLowerCase().includes("cholesterol") && value > 200)
        remarks.push("High Cholesterol – Cardiac Risk");

      if (test.test_name.toLowerCase().includes("hemoglobin") && value < 12)
        remarks.push("Low Hemoglobin – Possible Anemia");

      if (test.test_name.toLowerCase().includes("wbc") && value > 11000)
        remarks.push("High WBC – Possible Infection");
    });

    return remarks.length > 0
      ? remarks.join(" | ")
      : "All parameters are within normal limits.";
  };

  /* ===============================
     Download PDF
  ================================ */
  const downloadPDF = async () => {
    const input = document.getElementById("print-area");

    const canvas = await html2canvas(input);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, width, height);
    pdf.save("Lab_Report.pdf");
  };

  if (!data) return <div>Loading...</div>;

  const groupedResults = groupBySection();

  return (
    <div className="print-wrapper">

      <div id="print-area" className="report">

        {/* ===== HEADER ===== */}
        <h1>DR S M SHETTI POLYCLINIC AND DIAGNOSTIC CENTRE</h1>
        <h3>ALL IN ONE TEST REPORT</h3>
        <hr />

        {/* ===== PATIENT INFO ===== */}
        <div className="patient-info">
          <p><strong>Name:</strong> {data.patient?.name}</p>
          <p><strong>Age:</strong> {data.patient?.age}</p>
          <p><strong>Gender:</strong> {data.patient?.gender}</p>
          <p><strong>Date:</strong> {new Date(data.report_date).toDateString()}</p>
        </div>

        <hr />

        {/* ===== DYNAMIC SECTIONS ===== */}
        {Object.keys(groupedResults).map((section, index) => (
          <div key={index}>
            <h2>{section}</h2>

            <table>
              <thead>
                <tr>
                  <th>Test</th>
                  <th>Result</th>
                  <th>Normal Range</th>
                  <th>Flag</th>
                </tr>
              </thead>

              <tbody>
                {groupedResults[section].map((test, i) => {
                  const status = getResultStatus(
                    test.result_value,
                    test.normal_min,
                    test.normal_max
                  );

                  return (
                    <tr key={i}>
                      <td>{test.test_name}</td>

                      <td>
                        {test.result_value} {test.unit} {status.arrow}
                      </td>

                      <td>
                        {test.normal_min} - {test.normal_max} {test.unit}
                      </td>

                      <td>{status.flag}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ))}

        {/* ===== INTERPRETATION ===== */}
        <hr />
        <p><strong>Interpretation:</strong> {generateInterpretation()}</p>

        <div className="signature">
          <p>__________________________</p>
          <p>Authorized Signatory</p>
        </div>

      </div>

      {/* ===== ACTION BUTTONS ===== */}
      <div className="print-buttons">
        <button onClick={() => window.print()}>
          Print Report
        </button>

        <button onClick={downloadPDF}>
          Download PDF
        </button>
      </div>

    </div>
  );
}
