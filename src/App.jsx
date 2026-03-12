import { useState } from "react";
import LeftPanel from "./component/LeftPanel";
import Dashboard from "./component/Dashboard";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { initialReports } from "./data/mockData";

export default function App() {
  const [reports, setReports] = useLocalStorage(
    "dashboard-reports",
    initialReports,
  );
  const [selectedReport, setSelectedReport] = useState(reports[0] || null);

  const handleAddReport = (newReport) => {
    const updated = [newReport, ...reports];
    setReports(updated);
    setSelectedReport(newReport);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 font-sans">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-indigo-900 text-white h-12 flex items-center px-6 shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-indigo-400 rounded-sm" />
          <span className="font-bold text-sm tracking-wide">Take-Home</span>
        </div>
        <span className="ml-auto text-sm text-indigo-300">Dashboard</span>
      </div>

      {/* Body */}
      <div className="flex w-full mt-12 h-[calc(100vh-48px)]">
        <LeftPanel
          reports={reports}
          selectedId={selectedReport?.id}
          onSelect={setSelectedReport}
          onAdd={handleAddReport}
        />
        <Dashboard report={selectedReport} />
      </div>
    </div>
  );
}
