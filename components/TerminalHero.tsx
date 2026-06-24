"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { heroTerminalLines } from "@/data/content";

interface TypedLine {
  prompt: string;
  output: string;
  promptDone: boolean;
  outputDone: boolean;
}

export default function TerminalHero() {
  const [lines, setLines] = useState<TypedLine[]>(
    heroTerminalLines.map((l) => ({ ...l, promptDone: false, outputDone: false }))
  );
  const [activeLine, setActiveLine] = useState(0);

  useEffect(() => {
    if (activeLine >= heroTerminalLines.length) return;

    const target = heroTerminalLines[activeLine];
    let charIndex = 0;
    const isPrompt = !lines[activeLine].promptDone;
    const text = isPrompt ? target.prompt : target.output;

    const interval = setInterval(() => {
      charIndex++;
      setLines((prev) => {
        const next = [...prev];
        if (isPrompt) {
          next[activeLine] = { ...next[activeLine], prompt: text.slice(0, charIndex) };
        } else {
          next[activeLine] = { ...next[activeLine], output: text.slice(0, charIndex) };
        }
        return next;
      });

      if (charIndex >= text.length) {
        clearInterval(interval);
        setTimeout(() => {
          setLines((prev) => {
            const next = [...prev];
            if (isPrompt) {
              next[activeLine] = { ...next[activeLine], promptDone: true };
            } else {
              next[activeLine] = { ...next[activeLine], outputDone: true };
              setActiveLine((a) => a + 1);
            }
            return next;
          });
        }, isPrompt ? 250 : 0);
      }
    }, isPrompt ? 45 : 18);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLine]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass-panel glow-border w-full max-w-md rounded-xl font-mono text-sm shadow-2xl shadow-cyan-500/5"
      role="img"
      aria-label="Terminal de sécurité animé montrant une vérification de session réussie"
    >
      {/* Barre de titre */}
      <div className="flex items-center gap-2 border-b border-slate-700/50 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
        <span className="ml-2 text-xs text-slate-500">secure-session — zsh</span>
      </div>

      {/* Corps */}
      <div className="space-y-2 p-4 min-h-[148px]">
        {lines.map((line, i) => (
          <div key={i} className={i > activeLine ? "opacity-0" : "opacity-100"}>
            <div className="flex gap-2">
              <span className="text-emerald-400">➜</span>
              <span className="text-cyan-400">~</span>
              <span className="text-slate-200">{line.prompt}</span>
              {i === activeLine && !line.promptDone && (
                <span className="animate-pulse text-slate-200">▍</span>
              )}
            </div>
            {(line.promptDone || i < activeLine) && (
              <div className="pl-5 text-slate-400">
                {line.output}
                {i === activeLine && !line.outputDone && (
                  <span className="animate-pulse text-slate-200">▍</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
