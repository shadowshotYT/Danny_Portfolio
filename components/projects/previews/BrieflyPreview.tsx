import { Check, Copy, FileText, Sparkles } from "lucide-react";

export default function BrieflyPreview() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080D18] text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400">
            <Sparkles size={15} />
          </div>
          <span className="text-xs font-semibold tracking-wide">briefly.ai</span>
        </div>
        <span className="font-mono text-[9px] text-slate-500">WORKSPACE / 01</span>
      </div>

      <div className="grid min-h-[290px] md:grid-cols-[150px_1fr]">
        <aside className="hidden border-r border-white/10 p-3 md:block">
          <p className="mb-4 font-mono text-[9px] tracking-widest text-slate-600">
            WORKSPACE
          </p>
          <div className="flex items-center gap-2 rounded-lg bg-cyan-400/10 px-2 py-2 text-xs text-cyan-300">
            <FileText size={13} />
            Documents
          </div>
          <div className="mt-2 px-2 py-2 text-xs text-slate-500">
            Generation
          </div>
          <div className="px-2 py-2 text-xs text-slate-500">History</div>
          <div className="mt-8 border-t border-white/10 pt-4">
            <p className="font-mono text-[9px] text-slate-600">RECENT FILES</p>
            <p className="mt-3 text-[10px] text-slate-400">Project proposal</p>
            <p className="mt-3 text-[10px] text-slate-500">Meeting notes</p>
          </div>
        </aside>

        <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[1fr_190px]">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[9px] tracking-widest text-slate-500">
                DOCUMENT EDITOR
              </span>
              <span className="text-[9px] text-emerald-400">SAVED</span>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#101827] p-4">
              <p className="font-mono text-[9px] text-cyan-400">DOCUMENT / 001</p>
              <h3 className="mt-3 text-lg font-semibold">
                Project proposal
              </h3>
              <p className="mt-3 text-[10px] leading-5 text-slate-400">
                An overview of the project objectives, proposed approach and
                delivery strategy.
              </p>
              <div className="mt-4 space-y-2">
                <div className="h-1.5 w-full rounded bg-white/10" />
                <div className="h-1.5 w-[90%] rounded bg-white/10" />
                <div className="h-1.5 w-[75%] rounded bg-white/10" />
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-[9px] text-slate-500">Edited just now</span>
                <Copy size={13} className="text-slate-500" />
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-cyan-400/20 bg-cyan-400/[0.04] p-3">
            <div className="flex items-center gap-2 text-cyan-300">
              <Sparkles size={14} />
              <span className="text-[10px] font-semibold">AI ASSISTANT</span>
            </div>
            <p className="mt-4 text-[10px] leading-5 text-slate-400">
              Your content is ready to refine. Choose an action to continue.
            </p>
            <div className="mt-4 space-y-2">
              {["Improve writing", "Summarise", "Expand content"].map((item) => (
                <div
                  key={item}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-2 text-[9px] text-slate-300"
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 text-[9px] text-emerald-400">
              <Check size={12} />
              Ready to generate
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}