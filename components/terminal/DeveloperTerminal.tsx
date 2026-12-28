
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Terminal, Minus, Square, X } from "lucide-react";

type TerminalEntry = {
  command?: string;
  output: string[];
};

const commands = [
  "help",
  "about",
  "projects",
  "skills",
  "contact",
  "clear",
  "whoami",
  "stack",
];

const commandDescriptions: Record<string, string> = {
  help: "Display available commands",
  about: "Learn more about Danny",
  projects: "Explore featured projects",
  skills: "View technical skills",
  contact: "Navigate to contact section",
  clear: "Clear terminal history",
  whoami: "Display developer identity",
  stack: "Display current technology stack",
};

export default function DeveloperTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      output: [
        "DANNY.DEV INTERACTIVE TERMINAL",
        "Version 1.0.0",
        "",
        "Welcome to the developer interface.",
        "Type 'help' to view available commands.",
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalRef.current?.scrollTo({
      top: terminalRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [history]);

  function navigateToSection(section: string) {
    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function executeCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const command = input.trim().toLowerCase();

    if (!command) return;

    setInput("");

    if (command === "clear") {
      setHistory([]);
      return;
    }

    let output: string[] = [];

    switch (command) {
      case "help":
        output = [
          "AVAILABLE COMMANDS",
          "",
          ...commands.map(
            (item) => `${item.padEnd(12)} ${commandDescriptions[item]}`
          ),
        ];
        break;

      case "about":
        output = [
          "DEVELOPER PROFILE",
          "",
          "Name: Danny",
          "Role: Software Developer",
          "Education: BSc (Hons) Computing & IT",
          "Focus: Frontend / Full Stack Development",
          "Interests: AI, interactive web experiences and software engineering",
        ];
        navigateToSection("about");
        break;

      case "projects":
        output = [
          "LOADING PROJECT DATABASE...",
          "",
          "Briefly AI",
          "Gridly",
          "JARVIS",
          "Crave",
          "Template Foundry",
          "",
          "Navigating to project showcase...",
        ];
        navigateToSection("projects");
        break;

      case "skills":
        output = [
          "TECHNICAL SKILLS",
          "",
          "Frontend: React, Next.js, TypeScript",
          "Styling: Tailwind CSS",
          "Mobile: React Native, Expo",
          "3D: Three.js, React Three Fiber",
          "Tools: Git, GitHub, VS Code",
          "",
          "Navigating to skills...",
        ];
        navigateToSection("skills");
        break;

      case "contact":
        output = [
          "CONTACT INTERFACE",
          "",
          "Opening contact section...",
        ];
        navigateToSection("contact");
        break;

      case "whoami":
        output = [
          "USER: DANNY",
          "ROLE: SOFTWARE DEVELOPER",
          "ENVIRONMENT: DANNY.DEV",
          "STATUS: BUILDING SOMETHING GREAT",
        ];
        break;

      case "stack":
        output = [
          "CURRENT TECHNOLOGY STACK",
          "",
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Three.js",
          "React Three Fiber",
          "Motion",
        ];
        break;

      default:
        output = [
          `Command not recognised: ${command}`,
          "Type 'help' to see available commands.",
        ];
    }

    setHistory((previous) => [
      ...previous,
      {
        command,
        output,
      },
    ]);
  }

  return (
    <section className="relative mx-auto w-full max-w-4xl px-6 py-24">
      {/* Section heading */}
      <div className="mb-8">
        <p className="mb-3 font-mono text-xs tracking-[0.3em] text-cyan-400">
          05 / INTERACTIVE INTERFACE
        </p>

        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          COMMAND <span className="neon-text">CENTRE.</span>
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
          Explore my portfolio through an interactive command-line
          interface. Type a command to get started.
        </p>
      </div>

      {/* Terminal window */}
      <div className="overflow-hidden border border-cyan-400/20 bg-[#080a12] shadow-[0_0_45px_rgba(0,229,255,0.06)]">
        {/* Terminal header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#111629] px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>

            <div className="flex items-center gap-2 text-slate-400">
              <Terminal size={13} />
              <span className="font-mono text-[10px] tracking-widest">
                DANNY.DEV / TERMINAL
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-slate-500">
            <Minus size={13} />
            <Square size={11} />
            <X size={13} />
          </div>
        </div>

        {/* Terminal output */}
        <div
          ref={terminalRef}
          className="h-[340px] space-y-5 overflow-y-auto p-5 font-mono text-xs sm:p-7"
          onClick={() => inputRef.current?.focus()}
          aria-live="polite"
        >
          {history.map((entry, index) => (
            <div key={index} className="space-y-2">
              {entry.command && (
                <p className="text-cyan-400">
                  <span className="text-purple-400">danny@portfolio</span>
                  <span className="text-slate-500">:~$ </span>
                  {entry.command}
                </p>
              )}

              {entry.output.map((line, lineIndex) => (
                <p
                  key={lineIndex}
                  className={
                    line === ""
                      ? "h-1"
                      : "whitespace-pre-wrap break-words text-slate-400"
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          ))}

          {/* Command input */}
          <form
            onSubmit={executeCommand}
            className="flex items-center gap-2"
          >
            <span className="shrink-0 text-purple-400">
              danny@portfolio
            </span>

            <span className="shrink-0 text-slate-500">:~$</span>

            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-cyan-300 outline-none placeholder:text-slate-700"
              placeholder="Type a command..."
              autoComplete="off"
              spellCheck={false}
              aria-label="Enter a terminal command"
            />

            <span className="h-4 w-1.5 animate-pulse bg-cyan-400" />
          </form>
        </div>

        {/* Terminal footer */}
        <div className="flex items-center justify-between border-t border-white/10 bg-[#111629] px-4 py-3">
          <span className="font-mono text-[9px] tracking-widest text-slate-500">
            SESSION: ACTIVE
          </span>

          <span className="font-mono text-[9px] tracking-widest text-emerald-400">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            SYSTEM READY
          </span>
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-[9px] tracking-widest text-slate-600">
        INTERACTIVE PORTFOLIO INTERFACE // TYPE HELP TO BEGIN
      </p>
    </section>
  );
}
