import "./MetricCard.css";

type Trend = "up" | "down" | "flat";

interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
  trend?: Trend;
  trendLabel?: string;
  tone?: "default" | "warning";
}

const TREND_GLYPH: Record<Trend, string> = {
  up: "\u25B2",
  down: "\u25BC",
  flat: "\u2014",
};

export function MetricCard({
  label,
  value,
  unit,
  trend = "flat",
  trendLabel,
  tone = "default",
}: MetricCardProps) {
  return (
    <div className={`metric-card${tone === "warning" ? " metric-card-warning" : ""}`}>
      <div className="metric-card-label">{label}</div>
      <div className="metric-card-value">
        {value}
        {unit && <span className="metric-card-unit">{unit}</span>}
      </div>
      {trendLabel && (
        <div className={`metric-card-trend metric-card-trend-${trend}`}>
          <span aria-hidden="true">{TREND_GLYPH[trend]}</span>
          {trendLabel}
        </div>
      )}
    </div>
  );
}
