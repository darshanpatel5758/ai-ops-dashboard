import "./Sidebar.css";

const NAV_ITEMS = [
  { label: "Dashboard", active: true },
  { label: "Models" },
  { label: "Usage & Cost" },
  { label: "Agents" },
  { label: "Prompts" },
  { label: "Access & Keys" },
];

export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar-brand">
        <span className="sidebar-brand-mark" aria-hidden="true" />
        <span className="sidebar-brand-name">Ops Console</span>
      </div>

      <nav>
        <ul className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href="#"
                className={`sidebar-link${item.active ? " sidebar-link-active" : ""}`}
                aria-current={item.active ? "page" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-env">
          <span className="sidebar-env-dot" aria-hidden="true" />
          Production
        </div>
      </div>
    </aside>
  );
}
