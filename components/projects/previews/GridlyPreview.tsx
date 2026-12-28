import { Flame, Trophy, Zap } from "lucide-react";

const cells = [
  ["G", "R", "I", "D", ""],
  ["A", "", "O", "X", "P"],
  ["M", "O", "B", "I", "L"],
  ["E", "", "L", "", "E"],
  ["", "Y", "!", "!", ""],
];

export default function GridlyPreview() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111020] text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <span className="text-sm font-bold tracking-wide">
          <span className="text-purple-400">gridly.</span>
        </span>
        <span className="font-mono text-[9px] text-slate-500">DAILY CHALLENGE</span>
      </div>

      <div className="grid gap-5 p-4 sm:grid-cols-[1fr_180px] sm:p-5">
        <div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-[9px] tracking-widest text-purple-400">
                PUZZLE 001
              </p>
              <h3 className="mt-1 text-lg font-bold">Daily crossword</h3>
            </div>
            <div className="rounded-lg bg-purple-400/10 px-3 py-2 text-right">
              <p className="font-mono text-[8px] text-slate-500">LEVEL</p>
              <p className="text-sm font-bold text-purple-300">01</p>
            </div>
          </div>

          <div className="mx-auto mt-5 grid max-w-[270px] grid-cols-5 gap-1.5">
            {cells.flatMap((row, rowIndex) =>
              row.map((cell, colIndex) => {
                const filled = cell !== "";
                const selected = rowIndex === 0 && colIndex === 2;

                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className={`flex aspect-square items-center justify-center rounded-sm border text-sm font-bold ${
                      !filled
                        ? "border-transparent bg-transparent"
                        : selected
                          ? "border-purple-300 bg-purple-400/30 text-white"
                          : "border-white/15 bg-[#25223A] text-slate-200"
                    }`}
                  >
                    {cell}
                  </div>
                );
              }),
            )}
          </div>

          <div className="mx-auto mt-4 max-w-[270px] rounded-lg border border-purple-400/20 bg-purple-400/[0.06] p-3">
            <p className="font-mono text-[8px] tracking-widest text-purple-300">
              ACROSS / 01
            </p>
            <p className="mt-1 text-[10px] text-slate-300">
              A collection of rows and columns
            </p>
          </div>
        </div>

        <aside className="flex flex-col gap-3">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center gap-2 text-amber-300">
              <Flame size={14} />
              <span className="text-[9px] font-semibold">DAILY STREAK</span>
            </div>
            <p className="mt-2 text-2xl font-bold">03</p>
            <p className="text-[9px] text-slate-500">Days in a row</p>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center gap-2 text-purple-300">
              <Zap size={14} />
              <span className="text-[9px] font-semibold">EXPERIENCE</span>
            </div>
            <p className="mt-2 text-2xl font-bold">0 XP</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[15%] rounded-full bg-purple-400" />
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center gap-2 text-amber-300">
              <Trophy size={14} />
              <span className="text-[9px] font-semibold">CHALLENGE</span>
            </div>
            <p className="mt-2 text-[10px] leading-4 text-slate-400">
              Complete today&apos;s puzzle and keep your streak alive.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}