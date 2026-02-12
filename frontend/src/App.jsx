import { Routes, Route, useLocation } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import AddPatient from "./components/AddPatient";
import AddReport from "./components/AddReport";
import ReportPrint from "./components/ReportPrint";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import "./styles/layout.css";

function App() {
  const location = useLocation();

  // 🔥 Hide layout on print page
  const isPrintPage = location.pathname.startsWith("/print");

  return (
    <>
      {isPrintPage ? (
        // Print page without sidebar/header
        <Routes>
          <Route path="/print/:patientId" element={<ReportPrint />} />
        </Routes>
      ) : (
        // Normal Dashboard Layout
        <div className="app-layout">
          <Sidebar />

          <div className="main-area">
            <Header />

            <div className="content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/add-patient" element={<AddPatient />} />
                <Route path="/add-report/:patientId" element={<AddReport />} />
              </Routes>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
