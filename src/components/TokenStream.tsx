import { useEffect, useRef, useState } from "react";
import { mockStreamEvents, type StreamEvent } from "../data/mockUsage";
import "./TokenStream.css";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 3 });

let idCounter = 100;

function randomEvent(): StreamEvent {
  const templates = mockStreamEvents;
  const base = templates[Math.floor(Math.random() * templates.length)];
  const jitter = 0.6 + Math.random() * 0.8;
  idCounter += 1;
  return {
    id: `live-${idCounter}`,
    model: base.model,
    tokens: Math.round(base.tokens * jitter),
    costUsd: Number((base.costUsd * jitter).toFixed(4)),
  };
}

export function TokenStream() {
  const [events, setEvents] = useState<StreamEvent[]>(mockStreamEvents.slice(0, 6));
  const paused = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      if (paused.current) return;
      setEvents((prev) => [randomEvent(), ...prev].slice(0, 8));
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="token-stream"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="token-stream-header">
        <div>
          <div className="token-stream-title">Live request stream</div>
          <div className="token-stream-subtitle">Real time token and cost events across all models</div>
        </div>
        <span className="token-stream-live">
          <span className="token-stream-live-dot" aria-hidden="true" />
          Live
        </span>
      </div>

      <ul className="token-stream-list" aria-live="polite">
        {events.map((event, index) => (
          <li
            key={event.id}
            className={`token-stream-row${index === 0 ? " token-stream-row-new" : ""}`}
          >
            <span className="token-stream-model">{event.model}</span>
            <span className="token-stream-tokens">{event.tokens.toLocaleString()} tok</span>
            <span className="token-stream-cost">{currency.format(event.costUsd)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
