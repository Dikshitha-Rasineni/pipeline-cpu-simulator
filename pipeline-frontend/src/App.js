import React from "react";

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white font-sans">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-500">
          🚀 Pipeline CPU Instruction Simulator
        </h1>
        <p className="text-lg text-gray-300 max-w-xl mx-auto">
          Simulate and visualize the flow of CPU instructions through each pipeline stage — from Fetch to Write Back.
        </p>

        <div className="space-x-4">
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-lg font-semibold transition duration-300 shadow-lg hover:shadow-cyan-400/40">
            Simulate
          </button>
          <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl text-lg font-semibold transition duration-300">
            Reset
          </button>
        </div>
      </div>

      {/* Pipeline Diagram */}
      <div className="mt-16 grid grid-cols-5 gap-6 text-center">
        {["IF", "ID", "EX", "MEM", "WB"].map((stage, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-gray-800 border border-gray-700 hover:border-cyan-400 transition duration-300"
          >
            <h2 className="text-2xl font-bold text-cyan-400">{stage}</h2>
            <p className="text-sm text-gray-400 mt-2">
              {stage === "IF"
                ? "Instruction Fetch"
                : stage === "ID"
                ? "Instruction Decode"
                : stage === "EX"
                ? "Execute"
                : stage === "MEM"
                ? "Memory Access"
                : "Write Back"}
            </p>
          </div>
        ))}
      </div>

      <footer className="absolute bottom-4 text-gray-500 text-sm">
        © {new Date().getFullYear()} Pipeline Simulator • Designed by Dikshitha
      </footer>
    </div>
  );
}

export default App;
