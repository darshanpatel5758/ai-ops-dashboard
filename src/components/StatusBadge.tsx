import "./StatusBadge.css";

type Status = "healthy" | "degraded" | "error";

const STATUS_TEXT: Record<Status, string> = {
  healthy: "Healthy",
  degraded: "Degraded",
  error: "Error",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`status-badge status-badge-${status}`}>
      <span className="status-badge-dot" aria-hidden="true" />
      {STATUS_TEXT[status]}
    </span>
  );
}
