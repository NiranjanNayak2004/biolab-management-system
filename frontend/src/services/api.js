const API_BASE = "http://127.0.0.1:5000/api";

/* ================================
   PATIENT APIs
================================ */

export async function addPatient(patient) {
  const response = await fetch(`${API_BASE}/patients/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(patient)
  });

  if (!response.ok) {
    const err = await response.text();
    console.error("API ERROR:", err);
    throw new Error("Failed to add patient");
  }

  return response.json();
}


/* ================================
   REPORT APIs
================================ */

export async function addReport(patientId, report) {
  const response = await fetch(`${API_BASE}/reports/${patientId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(report)
  });

  if (!response.ok) {
    const err = await response.text();
    console.error("API ERROR:", err);
    throw new Error("Failed to save report");
  }

  return response.json();
}


export async function getReportForPrint(patientId) {
  const response = await fetch(
    `${API_BASE}/reports/print/${patientId}`
  );

  if (!response.ok) {
    const err = await response.text();
    console.error("API ERROR:", err);
    throw new Error("Failed to fetch report");
  }

  return response.json();
}
