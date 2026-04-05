import type { DetectionResultOut } from "../types/apiTypes";

interface Props {
  results: DetectionResultOut[];
}

const riskColor: Record<string, string> = {
  HIGH: "bg-red-100 text-red-700",
  MEDIUM: "bg-amber-100 text-amber-700",
  LOW: "bg-emerald-100 text-emerald-700",
};

export default function FraudTable({ results }: Props) {
  if (results.length === 0) {
    return (
      <div className="rounded-xl border border-cyan-900/40 bg-[#0b1120] border border-cyan-900/30 shadow-[0_0_15px_rgba(8,145,178,0.1)] p-6">
        <h3 className="text-base font-semibold text-slate-200 mb-2">
          Fraud Detection Results
        </h3>
        <p className="text-sm text-gray-400">No results yet. Upload transactions and run the pipeline.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-cyan-900/40 bg-[#0b1120] border border-cyan-900/30 shadow-[0_0_15px_rgba(8,145,178,0.1)]">
      <div className="border-b border-cyan-900/40 px-6 py-4">
        <h3 className="text-base font-semibold text-slate-200">
          Fraud Detection Results
          <span className="ml-2 text-sm font-normal text-gray-400">
            ({results.length} transactions)
          </span>
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-[#050b14] text-left text-xs font-medium uppercase tracking-wider text-slate-500">
              <th className="px-6 py-3">Transaction ID</th>
              <th className="px-6 py-3">Fraud Probability</th>
              <th className="px-6 py-3">Anomaly Score</th>
              <th className="px-6 py-3">Risk Level</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {results.map((r) => (
              <tr key={r.transaction_id} className="hover:bg-[#050b14] transition-colors">
                <td className="whitespace-nowrap px-6 py-3 font-mono text-xs text-slate-300">
                  {r.transaction_id}
                </td>
                <td className="px-6 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-20 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          r.fraud_score.fraud_probability >= 0.7
                            ? "bg-red-500"
                            : r.fraud_score.fraud_probability >= 0.3
                            ? "bg-amber-500"
                            : "bg-emerald-500"
                        }`}
                        style={{
                          width: `${Math.round(r.fraud_score.fraud_probability * 100)}%`,
                        }}
                      />
                    </div>
                    <span className="text-xs text-slate-400">
                      {(r.fraud_score.fraud_probability * 100).toFixed(1)}%
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3 text-xs text-slate-400">
                  {r.fraud_score.anomaly_score.toFixed(3)}
                </td>
                <td className="px-6 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      riskColor[r.fraud_score.risk_level] ?? "bg-[#0f172a] text-slate-400"
                    }`}
                  >
                    {r.fraud_score.risk_level}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
