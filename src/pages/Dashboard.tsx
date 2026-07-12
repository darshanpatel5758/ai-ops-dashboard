import { MetricCard } from "../components/MetricCard";
import { ModelTable } from "../components/ModelTable";
import { UsageChart } from "../components/UsageChart";
import { TokenStream } from "../components/TokenStream";
import { mockModels } from "../data/mockModels";
import { mockUsage } from "../data/mockUsage";
import "./Dashboard.css";

export function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <h1>Dashboard</h1>
        <p>Model health, usage, and spend across every provider connected to Ops Console.</p>
      </div>

      <div className="dashboard-metrics">
        <MetricCard
          label="Requests today"
          value="197.4"
          unit="k"
          trend="up"
          trendLabel="+8.2% vs yesterday"
        />
        <MetricCard
          label="Avg latency"
          value="642"
          unit="ms"
          trend="down"
          trendLabel="-4.1% vs yesterday"
        />
        <MetricCard
          label="Spend today"
          value="372.75"
          unit="usd"
          trend="up"
          trendLabel="+11.3% vs yesterday"
          tone="warning"
        />
      </div>

      <div className="dashboard-row">
        <UsageChart data={mockUsage} />
        <TokenStream />
      </div>

      <div className="dashboard-section">
        <div className="dashboard-section-header">
          <h2>Model registry</h2>
          <p>Every model currently connected to the platform</p>
        </div>
        <ModelTable rows={mockModels} />
      </div>
    </div>
  );
}
