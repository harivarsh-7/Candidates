import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Sparkles, Copy, Check, Play, RefreshCw, Flame, Code } from 'lucide-react';
import { TerminalLog } from '../types';

export const InteractiveTerminal: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const [copied, setCopied] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const initialLogs: TerminalLog[] = [
    { type: 'system', text: 'DEVspawn Engine v3.0.4 (x86_64-linux-gnu / Node v22.14.0)' },
    { type: 'info', text: 'Type "devspawn --help" or click any shortcut button below to run commands.' },
    { type: 'output', text: '🔥 Ready for instant stack spawning.' },
  ];

  const [logs, setLogs] = useState<TerminalLog[]>(initialLogs);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [logs]);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    const newLogs: TerminalLog[] = [...logs, { type: 'command', text: `$ ${trimmed}` }];

    const lower = trimmed.toLowerCase();

    if (lower === 'clear') {
      setLogs([]);
      setInputVal('');
      return;
    }

    if (lower === 'help' || lower === 'devspawn --help' || lower === 'devspawn -h') {
      newLogs.push(
        { type: 'info', text: 'DEVspawn CLI — Instant Stack & Sandbox Generator' },
        { type: 'output', text: 'USAGE:' },
        { type: 'output', text: '  npx devspawn <command> [options]' },
        { type: 'output', text: 'COMMANDS:' },
        { type: 'output', text: '  init <name>     Interactive full-stack scaffolding wizard' },
        { type: 'output', text: '  spawn <preset>  Spawn pre-configured stack (e.g. ai-saas, microservice)' },
        { type: 'output', text: '  list            List all 40+ verified stack templates' },
        { type: 'output', text: '  doctor          Diagnose local ports, Docker daemon & Node runtime' },
        { type: 'output', text: '  ai --prompt     Generate custom stack architecture from natural language' },
        { type: 'output', text: '  benchmark       Run cold start and container spin-up benchmark' }
      );
    } else if (lower.startsWith('devspawn list') || lower === 'list') {
      newLogs.push(
        { type: 'info', text: 'Available Verified Boilerplates:' },
        { type: 'output', text: '  • ai-agent-saas       Next.js 15 + FastAPI + Gemini 2.5 + Postgres' },
        { type: 'output', text: '  • fullstack-nexus     React 19 + FastAPI + Supabase + Redis' },
        { type: 'output', text: '  • go-microservice     Go 1.23 Gin + gRPC + Postgres + Prometheus' },
        { type: 'output', text: '  • realtime-canvas     SvelteKit + Bun Elysia + WebSockets + CRDT' },
        { type: 'output', text: '  • expo-universal      React Native Expo 52 + Supabase Auth' },
        { type: 'output', text: '  • ecommerce-stripe    Next.js 15 + Express + Stripe Checkout' },
        { type: 'success', text: 'Run "devspawn spawn <template-name>" to clone and run in 1.4s.' }
      );
    } else if (lower.startsWith('devspawn doctor') || lower === 'doctor') {
      newLogs.push(
        { type: 'info', text: 'Diagnosing local development environment...' },
        { type: 'success', text: '✔ Node.js runtime: v22.14.0 (Optimal)' },
        { type: 'success', text: '✔ Docker Engine: 27.3.1 Active & Healthy' },
        { type: 'success', text: '✔ Port 3000: Available for Frontend' },
        { type: 'success', text: '✔ Port 5432: Available for PostgreSQL' },
        { type: 'success', text: '✔ Port 8000: Available for FastAPI Backend' },
        { type: 'success', text: '✔ AI Engine: Google Gemini SDK Ready' },
        { type: 'output', text: '✨ All 6 health checks passed! Zero conflicts detected.' }
      );
    } else if (lower.startsWith('devspawn benchmark') || lower === 'benchmark') {
      newLogs.push(
        { type: 'info', text: '⚡ Running DEVspawn Cold-Start Performance Benchmark...' },
        { type: 'output', text: '  [1/4] Dependency resolution & hoisting ........ 0.31s' },
        { type: 'output', text: '  [2/4] Multi-stage Docker image synthesis ...... 0.42s' },
        { type: 'output', text: '  [3/4] Postgres schema & pgvector bootstrap .... 0.38s' },
        { type: 'output', text: '  [4/4] Hot-reloading dev server ready .......... 0.29s' },
        { type: 'success', text: '🚀 Total Cold Start: 1.40 seconds (99.2% faster than manual setup)' }
      );
    } else if (lower.startsWith('devspawn spawn') || lower.startsWith('devspawn init') || lower.startsWith('init')) {
      const target = trimmed.split(' ')[2] || 'my-app';
      newLogs.push(
        { type: 'info', text: `🚀 Spawning stack for project: "${target}"` },
        { type: 'output', text: '  ✔ Initializing TypeScript + Tailwind v4 configs' },
        { type: 'output', text: '  ✔ Wiring FastAPI backend & Google Gemini AI SDK' },
        { type: 'output', text: '  ✔ Generating Docker Compose & Postgres volume mappings' },
        { type: 'output', text: '  ✔ Emitting .env.example with secure type guards' },
        { type: 'success', text: `🎉 Successfully spawned "${target}" in 1.38s!` },
        { type: 'output', text: `   cd ${target} && pnpm dev` }
      );
    } else {
      newLogs.push(
        { type: 'warn', text: `Command not recognized: "${trimmed}"` },
        { type: 'info', text: 'Type "devspawn --help" or "devspawn list" to see available commands.' }
      );
    }

    setLogs(newLogs);
    setInputVal('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(inputVal);
  };

  const handleCopyLogs = () => {
    const text = logs.map(l => l.text).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="terminal-cli" className="py-16 sm:py-24 bg-[#FFF9F3] border-b border-orange-100 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold uppercase tracking-wider mb-2">
            <TerminalIcon className="w-3.5 h-3.5 text-orange-600" />
            Live Web Terminal Sandbox
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Test the DEVspawn CLI in your browser
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Interactive zero-latency terminal simulator. Run commands, diagnose your environment, and test boilerplate generation instantly.
          </p>
        </div>

        {/* Quick Command Buttons */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-4 text-xs font-mono">
          <span className="text-slate-500 font-sans text-xs mr-1 font-semibold">Try executing:</span>
          {[
            { label: 'devspawn list', cmd: 'devspawn list' },
            { label: 'devspawn spawn ai-saas', cmd: 'devspawn spawn ai-agent-saas' },
            { label: 'devspawn doctor', cmd: 'devspawn doctor' },
            { label: 'devspawn benchmark', cmd: 'devspawn benchmark' },
            { label: 'devspawn --help', cmd: 'devspawn --help' },
          ].map((btn) => (
            <button
              key={btn.label}
              onClick={() => runCommand(btn.cmd)}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-orange-100/80 text-orange-950 border border-orange-200 shadow-2xs transition-all active:scale-95 flex items-center gap-1"
            >
              <Play className="w-2.5 h-2.5 text-orange-600 fill-orange-600" />
              <span>{btn.label}</span>
            </button>
          ))}
        </div>

        {/* Terminal Window Frame */}
        <div className="bg-slate-950 border-2 border-orange-500/30 rounded-2xl overflow-hidden shadow-2xl shadow-orange-500/10">
          {/* Terminal Title Bar */}
          <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-2 font-mono text-xs text-slate-400 font-medium flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                devspawn@cloud-sandbox: ~ (zsh)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLogs}
                className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-colors"
                title="Copy Terminal Logs"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span className="hidden sm:inline">Copy</span>
              </button>
              <button
                onClick={() => setLogs(initialLogs)}
                className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
                title="Reset Terminal"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm h-72 sm:h-80 overflow-y-auto space-y-1.5 selection:bg-orange-500 selection:text-white">
            {logs.map((log, idx) => {
              if (log.type === 'command') {
                return (
                  <div key={idx} className="text-orange-400 font-bold pt-1">
                    {log.text}
                  </div>
                );
              }
              if (log.type === 'success') {
                return (
                  <div key={idx} className="text-emerald-400">
                    {log.text}
                  </div>
                );
              }
              if (log.type === 'warn') {
                return (
                  <div key={idx} className="text-amber-400">
                    {log.text}
                  </div>
                );
              }
              if (log.type === 'system') {
                return (
                  <div key={idx} className="text-slate-500 pb-1">
                    {log.text}
                  </div>
                );
              }
              if (log.type === 'info') {
                return (
                  <div key={idx} className="text-orange-200 font-medium">
                    {log.text}
                  </div>
                );
              }
              return (
                <div key={idx} className="text-slate-300">
                  {log.text}
                </div>
              );
            })}
            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Input Bar */}
          <form onSubmit={handleSubmit} className="border-t border-slate-800 bg-slate-900/90 p-2.5 sm:p-3 flex items-center gap-2">
            <span className="text-orange-500 font-mono font-bold text-sm pl-2">$</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type devspawn command... (e.g. devspawn benchmark)"
              className="w-full bg-transparent font-mono text-xs sm:text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-mono text-xs font-bold transition-all shadow-xs"
            >
              Run
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};
