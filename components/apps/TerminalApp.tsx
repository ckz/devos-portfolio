'use client';
import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { AppId } from '../types';

const COMMANDS: Record<string, string | string[]> = {
  help: [
    'Available commands:',
    '  whoami       — who is this person?',
    '  skills       — list technical skills',
    '  projects     — list projects',
    '  contact      — get contact info',
    '  experience   — work history',
    '  education    — academic background',
    '  fun          — something fun',
    '  clear        — clear terminal',
    '  exit         — close this window',
  ],
  whoami: [
    'Alex Rivers',
    'Full Stack Developer & AI Enthusiast',
    'Location: Earth (remote-friendly)',
    'Status: Open to opportunities',
    'Motto: "Ship fast, fix faster"',
  ],
  skills: [
    'Languages:   TypeScript, Python, Go, Rust (learning)',
    'Frontend:    React, Next.js, Tailwind, Framer Motion',
    'Backend:     Node.js, FastAPI, Express, GraphQL',
    'Database:    PostgreSQL, MongoDB, Redis, Prisma',
    'DevOps:      Docker, GitHub Actions, Vercel, AWS',
    'AI/ML:       OpenAI API, LangChain, Hugging Face',
  ],
  projects: [
    '1. NeuralChat    — AI chat platform (1.2k ⭐)',
    '2. PixelForge    — Browser pixel art editor (892 ⭐)',
    '3. FlowDB        — Visual DB schema designer (634 ⭐)',
    '4. DevOS         — This portfolio (you are here 👋)',
  ],
  contact: [
    'Email:    alex@rivers.dev',
    'GitHub:   github.com/alexrivers',
    'LinkedIn: linkedin.com/in/alexrivers',
    'Twitter:  @alexrivers_dev',
  ],
  experience: [
    '2022–now   Senior Frontend Engineer @ TechCorp',
    '2020–2022  Full Stack Developer @ StartupXYZ',
    '2018–2020  Junior Developer @ WebAgency',
    '2017–2018  Freelance Developer',
  ],
  education: [
    'B.Sc. Computer Science — State University (2017)',
    'Self-taught: everything else',
    'Currently: reading "Designing Data-Intensive Applications"',
  ],
  fun: [
    '🎮 Currently playing: Factorio (send help)',
    '☕ Coffee consumed today: 3 cups',
    '🐛 Bugs fixed today: 7',
    '🐛 Bugs introduced today: 5 (net positive!)',
    '🎵 Listening to: Lofi Hip Hop Radio',
    '💡 Random fact: I once debugged for 6 hours... it was a missing semicolon.',
  ],
  exit: ['Closing terminal...'],
};

interface Line {
  type: 'input' | 'output' | 'error';
  text: string;
}

export default function TerminalApp() {
  const [lines, setLines] = useState<Line[]>([
    { type: 'output', text: 'DevOS Terminal v1.0.0' },
    { type: 'output', text: 'Type "help" to see available commands.' },
    { type: 'output', text: '' },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: Line[] = [{ type: 'input', text: `alex@devos:~$ ${cmd}` }];

    if (!trimmed) {
      setLines(l => [...l, ...newLines]);
      return;
    }

    if (trimmed === 'clear') {
      setLines([]);
      return;
    }

    const result = COMMANDS[trimmed];
    if (result) {
      const outputs = Array.isArray(result) ? result : [result];
      outputs.forEach(t => newLines.push({ type: 'output', text: t }));
      if (trimmed === 'exit') {
        window.dispatchEvent(new CustomEvent<{ id: AppId }>('devos:close-app', { detail: { id: 'terminal' } }));
      }
    } else {
      newLines.push({ type: 'error', text: `command not found: ${trimmed}. Try "help"` });
    }

    newLines.push({ type: 'output', text: '' });
    setLines(l => [...l, ...newLines]);
    setHistory(h => [cmd, ...h]);
    setHistIdx(-1);
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      const idx = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(idx);
      setInput(history[idx] ?? '');
    } else if (e.key === 'ArrowDown') {
      const idx = Math.max(histIdx - 1, -1);
      setHistIdx(idx);
      setInput(idx === -1 ? '' : history[idx]);
    }
  };

  return (
    <div
      className="h-full p-4 font-mono text-xs overflow-auto cursor-text"
      style={{ background: '#050508', color: '#00D4FF' }}
      onClick={() => inputRef.current?.focus()}
    >
      {lines.map((l, i) => (
        <div key={i} className={
          l.type === 'input' ? 'text-green-400' :
          l.type === 'error' ? 'text-red-400' :
          'text-slate-300'
        }>
          {l.text || '\u00A0'}
        </div>
      ))}
      {/* Input line */}
      <div className="flex items-center gap-1">
        <span className="text-green-400">alex@devos:~$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          className="flex-1 bg-transparent outline-none text-white caret-cyan-400"
          autoFocus
          spellCheck={false}
          autoComplete="off"
        />
        <span className="terminal-cursor text-cyan-400">█</span>
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
