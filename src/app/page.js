"use client";

import { useState } from "react";

const API = "https://blackjack-api-0tyo.onrender.com";

export default function Home() {
  const [state, setState] = useState(null);
  const [error, setError] = useState("");

  async function call(method, path) {
    setError("");
    try {
      const res = await fetch(`${API}${path}`, { method });
      const data = await res.json();
      if (!res.ok || data?.error) {
        setError(data?.error || `Request failed (${res.status})`);
      }
      setState(data);
    } catch (e) {
      setError("Could not reach backend. Is FastAPI running on :8000?");
    }
  }

  const start = () => call("POST", "/start");
  const hit = () => call("POST", "/hit");
  const stand = () => call("POST", "/stand");
  const refresh = () => call("GET", "/state");
  return (
      <main className="min-h-screen p-6 flex justify-center bg-amber-50">
      <div className="w-full max-w-2xl space-y-6">
        <h1 className="text-center text-3xl font-bold text-black">Blackjack Project</h1>

        <div className="flex flex-wrap items-center gap-3">
          <button className="px-4 py-2 rounded bg-black text-white cursor-pointer hover:opacity-80" onClick={start}>
            New Game
          </button>
          <button className="px-4 py-2 rounded bg-black text-white cursor-pointer hover:opacity-80" onClick={hit} disabled={!state || state.is_over}>
            Hit
          </button>
          <button className="px-4 py-2 rounded bg-black text-white cursor-pointer hover:opacity-80" onClick={stand} disabled={!state || state.is_over}>
            Stand
          </button>
        </div>

        {error && <div className="p-3 rounded border text-red-600">{error}</div>}

        <div className="grid gap-4">
          <div className="p-4 rounded border">
            <div className="font-semibold text-black">Dealer</div>
            <div className="mt-2 text-black">
              {state?.dealer_cards ? state.dealer_cards.join(", ") : "—"}
            </div>
            <div className="text-sm text-black mt-1">
              Value: {state?.dealer_value ?? "Hidden"}
            </div>
          </div>

          <div className="p-4 rounded border">
            <div className="font-semibold text-black">Player</div>
            <div className="mt-2 text-black">
              {state?.player_cards ? state.player_cards.join(", ") : "—"}
            </div>
            <div className="text-sm mt-1 text-black">
              Value: {state?.player_value ?? "—"}
            </div>
          </div>

          <div className="p-4 rounded border">
            <div className="font-semibold text-black">Status</div>
            <div className="mt-2 text-black">
              {!state ? "Click New Game to start." : state.is_over ? `Game over — ${state.result}` : "In progress"}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
