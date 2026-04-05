import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Investigations from "./pages/Investigations";
import Reports from "./pages/Reports";
import { PipelineProvider } from "./hooks/usePipeline";

export default function App() {
  return (
    <PipelineProvider>
      <div className="flex h-screen flex-col bg-[#0b1120] border border-cyan-900/30 shadow-[0_0_15px_rgba(8,145,178,0.1)]">
        <Navbar />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto bg-[#050b14]">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/investigations" element={<Investigations />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </main>
        </div>
      </div>
    </PipelineProvider>
  );
}