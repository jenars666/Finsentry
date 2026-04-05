import { useState } from "react";
import SARViewer from "../components/SARViewer";
import { usePipeline } from "../hooks/usePipeline";

export default function Reports() {
  const { sarReports, hasResults } = usePipeline();
  const [selectedCase, setSelectedCase] = useState<string | null>(
    sarReports.length > 0 ? sarReports[0].dossier_id : null
  );

  return (
    <div className="space-y-6 p-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-200">FIR Reports</h2>
        <p className="text-sm text-slate-500 mt-1">
          Generate and review Fraud Incident Records.
        </p>
      </div>

      {/* Empty state */}
      {!hasResults && (
        <div className="rounded-xl border border-dashed border-cyan-800/50 bg-[#0b1120] border border-cyan-900/30 shadow-[0_0_15px_rgba(8,145,178,0.1)] p-12 text-center">
          <p className="text-lg font-semibold text-gray-400">
            Run Investigation First
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Go to the Dashboard and upload transactions to run the pipeline.
          </p>
        </div>
      )}

      {/* FIR report list + viewer */}
      {sarReports.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* FIR list */}
          <div className="rounded-xl border border-cyan-900/40 bg-[#0b1120] border border-cyan-900/30 shadow-[0_0_15px_rgba(8,145,178,0.1)]">
            <div className="border-b border-cyan-900/40 px-6 py-4">
              <h3 className="text-base font-semibold text-slate-200">
                Generated Reports ({sarReports.length})
              </h3>
            </div>
            <div className="max-h-[500px] overflow-y-auto">
              {sarReports.map((fir) => (
                <button
                  key={fir.report_id}
                  onClick={() => setSelectedCase(fir.dossier_id)}
                  className={`w-full text-left px-5 py-3 border-b border-gray-100 transition-colors ${
                    selectedCase === fir.dossier_id
                      ? "bg-cyan-950"
                      : "hover:bg-[#050b14]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-300">
                        {fir.subject_entity}
                      </p>
                      <p className="text-xs text-gray-400 font-mono mt-0.5">
                        {fir.report_id}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          fir.is_valid
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {fir.is_valid ? "Valid" : "Invalid"}
                      </span>
                      <span className="text-xs text-slate-500">
                        Risk: {(fir.risk_score * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* FIR viewer */}
          <div className="lg:col-span-2">
            <SARViewer caseId={selectedCase} />
          </div>
        </div>
      )}

      {hasResults && sarReports.length === 0 && (
        <div className="rounded-xl border border-cyan-900/40 bg-[#0b1120] border border-cyan-900/30 shadow-[0_0_15px_rgba(8,145,178,0.1)] p-8 text-center">
          <p className="text-sm text-gray-400">
            No FIR reports were generated. The investigation did not produce
            any cases with sufficient risk to report.
          </p>
        </div>
      )}
    </div>
  );
}
