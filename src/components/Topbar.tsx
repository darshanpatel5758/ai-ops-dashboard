import "./Topbar.css";

export function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-crumb">
        <span className="topbar-crumb-parent">Ops Console</span>
        <span className="topbar-crumb-sep" aria-hidden="true">/</span>
        <span className="topbar-crumb-current">Dashboard</span>
      </div>

      <div className="topbar-actions">
        <label className="topbar-search">
          <span className="sr-only">Search models, prompts, agents</span>
          <input type="search" placeholder="Search models, prompts, agents" />
        </label>
        <button className="topbar-avatar" aria-label="Account menu">DP</button>
      </div>
    </header>
  );
}
