import React, { useState, useRef } from "react";
import "./index.css";

export default function App() {
  const stages = ["IF", "ID", "EX", "MEM", "WB"];
  const [running, setRunning] = useState(false);
  const [activeStage, setActiveStage] = useState(null);
  const [beamIndex, setBeamIndex] = useState(null);
  const [logs, setLogs] = useState([]);
  const timerRef = useRef(null);

  const runSimulation = () => {
    if (running) return;
    setLogs([]);
    setRunning(true);
    let i = 0;

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const stageInterval = setInterval(() => {
      if (i < stages.length) {
        const st = stages[i];
        setActiveStage(st);
        setLogs((prev) => [
          ...prev,
          `Stage: ${st} → Processing instruction: ADD R1, R2, R3`,
        ]);
        i++;
      } else {
        clearInterval(stageInterval);
        setActiveStage(null);
        setRunning(false);
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
      }
    }, 900);

    // beam mover
    timerRef.current = setInterval(() => {
      setBeamIndex((prev) => {
        const next = prev === null ? 0 : (prev + 1) % stages.length;
        return next;
      });
    }, 220);
  };

  const resetSimulation = () => {
    setRunning(false);
    setActiveStage(null);
    setBeamIndex(null);
    setLogs([]);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const buttonStateClass = running
    ? "bg-gray-600 cursor-not-allowed"
    : "bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-105 shadow-lg";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex flex-col items-center justify-start p-8 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-2/3 h-96 mx-auto mt-8 bg-gradient-to-tr from-cyan-600/10 via-indigo-500/6 to-pink-400/6 blur-3xl opacity-60 rounded-3xl"></div>
      </div>

      <header className="relative z-10 w-full max-w-5xl text-center mt-6">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 drop-shadow-[0_10px_40px_rgba(59,130,246,0.12)]">
          ⚙️ Pipeline CPU Instruction Simulator
        </h1>
        <p className="text-gray-300 mb-6">Simulate & visualize a 5-stage CPU pipeline (frontend-only).</p>

        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => { runSimulation(); }}
            disabled={running}
            className={"px-6 py-3 rounded-xl font-semibold transition transform " + buttonStateClass}
          >
            {running ? "Simulating..." : "▶️ Simulate"}
          </button>

          <button
            onClick={resetSimulation}
            className="px-5 py-3 rounded-xl bg-gray-800 border border-gray-700 hover:bg-gray-700 transition"
          >
            🔄 Reset
          </button>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-5xl mt-10">
        <div className="grid grid-cols-5 gap-6">
          {stages.map((s, idx) => {
            const isActive = activeStage === s;
            const showBeam = beamIndex === idx;
            return (
              <div
                key={s}
                className={`p-6 rounded-2xl bg-gray-800/60 border ${isActive ? "border-cyan-300 stage-active" : "border-gray-700"} transition-all duration-300 min-h-[110px] flex flex-col justify-between`}
              >
                <div>
                  <h3 className="text-xl font-bold text-cyan-300">{s}</h3>
                  <p className="text-sm text-gray-300 mt-2">
                    {s === "IF"
                      ? "Instruction Fetch"
                      : s === "ID"
                      ? "Instruction Decode"
                      : s === "EX"
                      ? "Execute"
                      : s === "MEM"
                      ? "Memory Access"
                      : "Write Back"}
                  </p>
                </div>

                <div className="mt-4">
                  {showBeam ? <div className="beam w-full" /> : <div style={{ height: 8 }} />}
                </div>
              </div>
            );
          })}
        </div>

        <section className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-4 max-h-56 overflow-auto">
          <h4 className="text-cyan-300 font-semibold mb-2">Simulation Log</h4>
          {logs.length === 0 ? (
            <div className="text-gray-500">No events yet. Click <strong>Simulate</strong>.</div>
          ) : (
            <ul className="text-sm text-gray-200 space-y-1">
              {logs.map((l, i) => (<li key={i} className="log-item">• {l}</li>))}
            </ul>
          )}
        </section>
      </main>

      <footer className="absolute bottom-4 text-sm text-gray-500 w-full text-center z-10">© {new Date().getFullYear()} Pipeline Simulator • Designed by Dikshitha</footer>
    </div>
  );
}
