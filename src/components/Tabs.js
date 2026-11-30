"use client";

import { useState } from "react";

export default function Tabs({ tabs }) {
  const [active, setActive] = useState(0);
  return (
    <div className="tabs">
      <div className="tab-list" role="tablist">
        {tabs.map((t, n) => (
          <button key={t.label} role="tab" id={`tab-${n}`} aria-selected={n === active} aria-controls={`panel-${n}`} className={n === active ? "is-active" : ""} onClick={() => setActive(n)}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, n) => (
        <div key={t.label} role="tabpanel" id={`panel-${n}`} aria-labelledby={`tab-${n}`} hidden={n !== active} className="tab-panel">
          {t.content}
        </div>
      ))}
    </div>
  );
}
