
"use client";

import { motion } from "motion/react";
import { Terminal } from "lucide-react";

const metrics = [
  { label: "RENDER ENGINE", value: "THREE.JS", width: "92%" },
  { label: "INTERFACE", value: "REACT / NEXT", width: "85%" },
  { label: "SYSTEM CORE", value: "ACTIVE", width: "100%" },
];

export default function SystemHUD() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {/* Top-right telemetry */}
      <motion.div
        initial={{ opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute right-0 top-4 w-48 border border-cyan-400/20 bg-[#080a12]/85 p-4 backdrop-blur-xl sm:right-2 sm:top-10"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[9px] tracking-[0.2em] text-cyan-400">
            SYSTEM TELEMETRY
          </span>
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_10px_#00e5ff]" />
        </div>

        {metrics.map((metric, index) => (
          <div key={metric.label} className="mb-4 last:mb-0">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-mono text-[8px] text-slate-500">
                {metric.label}
              </span>
              <span className="font-mono text-[8px] text-slate-300">
                {metric.value}
              </span>
            </div>

            <div className="h-[3px] overflow-hidden bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: metric.width }}
                transition={{ duration: 1.2, delay: 1.2 + index * 0.2 }}
                className="h-full bg-cyan-400 shadow-[0_0_8px_#00e5ff]"
              />
            </div>
          </div>
        ))}
      </motion.div>

      {/* Bottom-left terminal */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="absolute bottom-5 left-0 w-56 border border-purple-400/20 bg-[#080a12]/90 p-3 backdrop-blur-xl sm:bottom-10 sm:left-2"
      >
        <div className="mb-3 flex items-center gap-2 border-b border-white/10 pb-2">
          <Terminal size={12} className="text-purple-400" />
          <span className="font-mono text-[9px] tracking-widest text-purple-300">
            DANNY.DEV / TERMINAL
          </span>
        </div>

        <div className="space-y-2 font-mono text-[9px]">
          <p className="text-slate-500">
            <span className="text-cyan-400">&gt;</span> initialising portfolio...
          </p>
          <p className="text-slate-500">
            <span className="text-cyan-400">&gt;</span> loading components...
          </p>
          <p className="text-emerald-400">
            <span className="text-emerald-400">&gt;</span> all systems operational
          </p>
          <p className="flex items-center gap-1 text-cyan-300">
            <span>&gt;</span> ready to build
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="inline-block h-3 w-[5px] bg-cyan-400"
            />
          </p>
        </div>
      </motion.div>

      {/* Core identification */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-5 right-0 hidden text-right sm:block"
      >
        <p className="font-mono text-[9px] tracking-[0.25em] text-slate-500">
          ENERGY SIGNATURE
        </p>
        <p className="mt-1 font-mono text-xs tracking-widest text-cyan-400">
          0x00E5FF // ONLINE
        </p>
      </motion.div>
    </div>
  );
}
