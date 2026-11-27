"use client";

import { useEffect, useState } from "react";

type State = "checking" | "online" | "offline";

export default function ApiStatus() {
  const [state, setState] = useState<State>("checking");

  useEffect(() => {
    const controller = new AbortController();
    const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

    fetch(`${baseUrl}/health`, { signal: controller.signal })
      .then((response) => setState(response.ok ? "online" : "offline"))
      .catch(() => {
        if (!controller.signal.aborted) setState("offline");
      });

    return () => controller.abort();
  }, []);

  const labels: Record<State, string> = {
    checking: "Conectando à API",
    online: "API conectada",
    offline: "API indisponível",
  };

  return (
    <div className={`api-status api-status--${state}`} role="status" aria-live="polite">
      <span className="status-dot" aria-hidden="true" />
      {labels[state]}
    </div>
  );
}
