import { StatusBadge } from "./StatusBadge";
import type { ModelRow } from "../data/mockModels";
import "./ModelTable.css";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const number = new Intl.NumberFormat("en-US");

export function ModelTable({ rows }: { rows: ModelRow[] }) {
  return (
    <div className="model-table-wrap">
      <table className="model-table">
        <thead>
          <tr>
            <th scope="col">Model</th>
            <th scope="col">Provider</th>
            <th scope="col">Status</th>
            <th scope="col">Avg latency</th>
            <th scope="col">Requests today</th>
            <th scope="col">Cost today</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td className="model-table-name">{row.name}</td>
              <td className="model-table-muted">{row.provider}</td>
              <td>
                <StatusBadge status={row.status} />
              </td>
              <td className="model-table-mono">{row.avgLatencyMs} ms</td>
              <td className="model-table-mono">{number.format(row.requestsToday)}</td>
              <td className="model-table-mono">{currency.format(row.costTodayUsd)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
