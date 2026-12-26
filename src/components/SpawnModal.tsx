import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Flame, 
  CheckCircle2, 
  Copy, 
  Check, 
  Download, 
  Terminal, 
  X, 
  ExternalLink, 
  Loader2, 
  Boxes, 
  Code2, 
  Sparkles, 
  Play,
  Layers,
  Cpu,
  Database
} from 'lucide-react';
import { StackConfig, TemplateItem } from '../types';

interface SpawnModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetConfig?: StackConfig;
  targetTemplate?: TemplateItem;
}

export const SpawnModal: React.FC<SpawnModalProps> = ({
  isOpen,
  onClose,
  targetConfig,
  targetTemplate,
}) => {
  const [progress, setProgress] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [activeTab, setActiveTab] = useState<'cli' | 'download' | 'sandbox'>('cli');

  const projectName = targetTemplate ? targetTemplate.id : targetConfig?.projectName || 'my-spawn-app';

  const steps = [
    { title: 'Resolving dependency graph & peer matrix', time: '0.3s' },
    { title: 'Generating typed API client & schema bindings', time: '0.4s' },
    { title: 'Synthesizing Dockerfiles & multi-stage Compose networks', time: '0.4s' },
    { title: 'Allocating ephemeral sandbox runtime & port mapping', time: '0.3s' },
  ];

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      setCurrentStepIndex(0);
      setIsDone(false);
      return;
    }

    // Run simulated spawning progress
    let p = 0;
    const interval = setInterval(() => {
      p += 10;
      setProgress(Math.min(p, 100));

      if (p >= 25 && p < 50) setCurrentStepIndex(1);
      else if (p >= 50 && p < 75) setCurrentStepIndex(2);
      else if (p >= 75 && p < 100) setCurrentStepIndex(3);
      else if (p >= 100) {
        clearInterval(interval);
        setIsDone(true);
        setCurrentStepIndex(4);

        // Warm orange & gold confetti burst
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ea580c', '#f97316', '#fbbf24', '#f59e0b', '#fff7ed']
          });
        } catch (e) {
          // ignore if canvas unavailable
        }
      }
    }, 140);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const cliString = targetTemplate 
    ? `npx devspawn spawn ${targetTemplate.id}`
    : `npx devspawn init ${targetConfig?.projectName || 'my-app'} --fe=${targetConfig?.frontend || 'nextjs'} --be=${targetConfig?.backend || 'fastapi'} --db=${targetConfig?.database || 'postgres-prisma'}`;

  const handleCopyCmd = () => {
    navigator.clipboard.writeText(cliString);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  const handleDownloadZip = () => {
    // Generate sample README/starter file blob for real user download experience
    const readmeContent = `# ${projectName}
Scaffolded via DEVspawn Engine 3.0

## Quick Start
\`\`\`bash
${targetConfig?.packageManager || 'pnpm'} install
${targetConfig?.packageManager || 'pnpm'} dev
\`\`\`

## Architecture
- Frontend: ${targetTemplate ? targetTemplate.stack.frontend : targetConfig?.frontend}
- Backend: ${targetTemplate ? targetTemplate.stack.backend : targetConfig?.backend}
- Database: ${targetTemplate ? targetTemplate.stack.database : targetConfig?.database}
- AI SDK: ${targetTemplate ? (targetTemplate.stack.ai || 'None') : targetConfig?.ai}

Happy building with DEVspawn!
`;

    const blob = new Blob([readmeContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectName}-scaffold.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white rounded-3xl border border-orange-200 shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <Flame className="w-5 h-5 fill-white text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base">
                {isDone ? 'Stack Ready to Launch!' : 'Spawning Stack Environment...'}
              </h3>
              <div className="text-xs text-orange-100 font-mono">
                Project: {projectName}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          
          {/* Progress Bar & Sequence */}
          {!isDone ? (
            <div className="space-y-5 py-4">
              {/* Progress Meter */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700 mb-2 font-mono">
                  <span>SCAFFOLDING PIPELINE</span>
                  <span className="text-orange-600">{progress}%</span>
                </div>
                <div className="w-full h-2.5 bg-orange-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-orange-600 to-amber-500 rounded-full transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Step checklist */}
              <div className="space-y-2.5">
                {steps.map((step, idx) => {
                  const isFinished = currentStepIndex > idx;
                  const isCurrent = currentStepIndex === idx;
                  return (
                    <div
                      key={idx}
                      className={`flex items-center justify-between p-2.5 rounded-xl text-xs font-medium transition-all ${
                        isFinished
                          ? 'bg-orange-50 text-slate-800'
                          : isCurrent
                          ? 'bg-orange-100 text-orange-950 font-bold shadow-2xs'
                          : 'text-slate-400 opacity-60'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isFinished ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : isCurrent ? (
                          <Loader2 className="w-4 h-4 text-orange-600 animate-spin shrink-0" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border border-slate-300 shrink-0" />
                        )}
                        <span>{step.title}</span>
                      </div>
                      <span className="font-mono text-[10px] text-slate-400">{step.time}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Completed View */
            <div className="space-y-5 animate-in fade-in duration-300">
              
              {/* Success Banner */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <div>
                  <div className="font-bold text-emerald-950 text-sm">
                    Spawn complete in 1.38s!
                  </div>
                  <div className="text-xs text-emerald-800 mt-0.5">
                    All configs, Docker orchestration, and dependencies wired cleanly.
                  </div>
                </div>
              </div>

              {/* Action Tabs: Run in Terminal / Download / Sandbox */}
              <div className="flex rounded-xl bg-orange-50 p-1 border border-orange-200 text-xs font-semibold">
                <button
                  onClick={() => setActiveTab('cli')}
                  className={`flex-1 py-2 rounded-lg transition-all ${
                    activeTab === 'cli' ? 'bg-orange-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Terminal Run
                </button>
                <button
                  onClick={() => setActiveTab('download')}
                  className={`flex-1 py-2 rounded-lg transition-all ${
                    activeTab === 'download' ? 'bg-orange-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Download Source
                </button>
                <button
                  onClick={() => setActiveTab('sandbox')}
                  className={`flex-1 py-2 rounded-lg transition-all ${
                    activeTab === 'sandbox' ? 'bg-orange-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Cloud Sandbox
                </button>
              </div>

              {/* Tab 1: Terminal Command */}
              {activeTab === 'cli' && (
                <div className="space-y-3">
                  <p className="text-xs text-slate-600">
                    Paste this command into your terminal to initialize and run the generated codebase:
                  </p>
                  <div className="p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs flex items-center justify-between gap-2 overflow-x-auto">
                    <span className="text-orange-300 truncate">{cliString}</span>
                    <button
                      onClick={handleCopyCmd}
                      className="p-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white shrink-0"
                    >
                      {copiedCmd ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Tab 2: Download */}
              {activeTab === 'download' && (
                <div className="space-y-3 text-center py-2">
                  <p className="text-xs text-slate-600">
                    Download the pre-bundled starter manifest with Docker configs and dependency definitions.
                  </p>
                  <button
                    onClick={handleDownloadZip}
                    className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download {projectName}.zip</span>
                  </button>
                </div>
              )}

              {/* Tab 3: Sandbox */}
              {activeTab === 'sandbox' && (
                <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-200 text-center space-y-2">
                  <div className="text-xs font-bold text-slate-900">
                    Ephemeral Cloud Sandbox Provisioned
                  </div>
                  <div className="text-[11px] font-mono text-orange-700 bg-white p-2 rounded-lg border border-orange-200">
                    https://sandbox-{projectName}-x83.devspawn.run
                  </div>
                  <button
                    onClick={() => {
                      alert(`Opening ephemeral preview for ${projectName}... Dev server running on port 3000.`);
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-orange-600 text-white text-xs font-bold hover:bg-orange-500 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Live Sandbox Window
                  </button>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-orange-50/60 px-6 py-3 border-t border-orange-100 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-mono">
            DEVspawn Engine v3.0 · MIT License
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-white border border-orange-200 font-semibold text-slate-700 hover:bg-orange-100/70 transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
