import {
  Activity,
  BrainCircuit,
  Mic,
  Radio,
  Terminal,
} from "lucide-react";

export default function JarvisPreview() {
  return (
    <div className="overflow-hidden rounded-xl border border-cyan-400/15 bg-[#070B13] text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <BrainCircuit size={15} className="text-cyan-400" />
          <span className="font-mono text-xs tracking-widest">J.A.R.V.I.S</span>
        </div>
        <span className="flex items-center gap-2 font-mono text-[9px] text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          SYSTEM STANDBY
        </span>
      </div>

      <div className="grid gap-4 p-4 md:grid-cols-[1fr_190px] md:p-6">
        <div className="flex min-h-[230px] flex-col items-center justify-center rounded-lg border border-cyan-400/10 bg-[radial-gradient(circle,rgba(0,229,255,0.10),transparent_65%)]">
          <div className="relative flex h-36 w-36 items-center justify-center">
            <div className="absolute inset-0 animate-spin rounded-full border border-dashed border-cyan-400/30" />
            <div className="absolute inset-3 rounded-full border border-cyan-400/20" />
            <div className="absolute inset-7 rounded-full border border-cyan-400/30 shadow-[0_0_35px_rgba(0,229,255,0.12)]" />
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-cyan-300/40 bg-cyan-400/10 shadow-[0_0_35px_rgba(0,229,255,0.25)]">
              <BrainCircuit size={29} className="text-cyan-300" />
            </div>
          </div>

          <p className="mt-4 font-mono text-[10px] tracking-[0.3em] text-cyan-300">
            SYSTEM ONLINE
          </p>
          <p className="mt-2 text-[9px] text-slate-500">
            Awaiting user interaction
          </p>
        </div>

        <div className="space-y-3">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center gap-2 text-cyan-300">
              <Activity size={13} />
              <span className="font-mono text-[9px]">SYSTEM STATUS</span>
            </div>
            <div className="mt-3 space-y-2">
              {["CORE", "MEMORY", "INTERFACE"].map((item) => (
                <div key={item} className="flex items-center justify-between">
                  <span className="font-mono text-[8px] text-slate-500">{item}</span>
                  <span className="text-[8px] text-emerald-400">READY</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center gap-2 text-purple-300">
              <Radio size={13} />
              <span className="font-mono text-[9px]">INTERACTION</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10">
                <Mic size={14} className="text-cyan-300" />
              </div>
              <span className="text-[9px] text-slate-400">Voice interface</span>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-black/30 p-3">
            <div className="flex items-center gap-2 text-slate-400">
              <Terminal size={12} />
              <span className="font-mono text-[8px]">SYSTEM LOG</span>
            </div>
            <p className="mt-3 font-mono text-[8px] leading-4 text-cyan-400/70">
              {">"} Initialising interface...
              <br />
              {">"} Loading system modules...
              <br />
              {">"} Awaiting command_
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}