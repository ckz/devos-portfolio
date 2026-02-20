'use client';
import { useState } from 'react';

const tree = [
  {
    name: 'Home',
    icon: '🏠',
    children: [
      { name: 'Documents', icon: '📁', children: [
        { name: 'resume_final.pdf', icon: '📄', content: 'Alex Rivers — Full Stack Developer\n\nExperience: 7 years\nSpecialty: React, Node.js, AI integrations\n\n[This is a fake file. But the skills are real!]' },
        { name: 'resume_final_v2.pdf', icon: '📄', content: 'Same as above but with a typo fixed.' },
        { name: 'resume_FINAL_USE_THIS.pdf', icon: '📄', content: 'We have all been here.' },
      ]},
      { name: 'Projects', icon: '💼', children: [
        { name: 'neuralchat/', icon: '📁', content: 'AI chat platform — 47,293 lines of code' },
        { name: 'pixelforge/', icon: '📁', content: 'Pixel art editor — 12,847 lines of code' },
        { name: 'devos/', icon: '📁', content: 'This portfolio — you are inside it right now 🤯' },
      ]},
      { name: 'Desktop', icon: '🖥️', children: [
        { name: 'TODO.txt', icon: '📝', content: '1. Fix that one bug\n2. Write tests (someday)\n3. Update README\n4. Sleep\n5. Repeat' },
        { name: 'passwords.txt', icon: '🔒', content: 'Nice try 😏' },
        { name: 'memes/', icon: '📁', content: '2,847 programming memes. Carefully curated.' },
      ]},
      { name: '.secret', icon: '🕵️', children: [
        { name: 'easter_egg.txt', icon: '🥚', content: '🎉 You found it!\n\nCongrats on your curiosity.\nThat\'s a great trait in a developer.\n\nHere\'s a cookie: 🍪' },
      ]},
    ],
  },
];

type FileNode = { name: string; icon: string; children?: FileNode[]; content?: string };

export default function FinderApp() {
  const [path, setPath] = useState<FileNode[]>([tree[0]]);
  const [preview, setPreview] = useState<string | null>(null);

  const current = path[path.length - 1];
  const rootChildren = tree[0].children ?? [];

  return (
    <div className="flex h-full font-mono text-xs" style={{ color: '#e2e8f0' }}>
      {/* Sidebar */}
      <div className="w-32 shrink-0 p-3 space-y-1" style={{ background: '#0d0d15', borderRight: '1px solid #1e1e2e' }}>
        <p className="text-slate-500 text-xs mb-2">Favorites</p>
        {['Home', 'Projects', 'Desktop'].map(name => (
          <button
            key={name}
            className="w-full flex items-center gap-1.5 px-2 py-1 rounded cursor-pointer hover:bg-white/5 text-slate-400 text-left"
            onClick={() => {
              if (name === 'Home') {
                setPath([tree[0]]);
                return;
              }

              const node = rootChildren.find(child => child.name === name);
              if (node) {
                setPath([tree[0], node]);
              }
            }}
          >
            <span>📁</span><span>{name}</span>
          </button>
        ))}
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1 px-4 py-2 text-xs text-slate-500" style={{ borderBottom: '1px solid #1e1e2e' }}>
          {path.map((p, i) => (
            <span key={i} className="flex items-center gap-1">
              {i > 0 && <span>/</span>}
              <button
                className="hover:text-cyan-400 transition-colors"
                onClick={() => setPath(prev => prev.slice(0, i + 1))}
              >{p.name}</button>
            </span>
          ))}
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* File list */}
          <div className="flex-1 p-3 overflow-auto">
            <div className="grid grid-cols-3 gap-2">
              {current.children?.map(node => (
                <button
                  key={node.name}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white/5 transition-colors text-center"
                  onDoubleClick={() => {
                    if (node.children) setPath(p => [...p, node]);
                    else setPreview(node.content ?? '');
                  }}
                  onClick={() => !node.children && setPreview(node.content ?? '')}
                >
                  <span className="text-2xl">{node.icon}</span>
                  <span className="text-xs text-slate-400 break-all leading-tight">{node.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          {preview !== null && (
            <div className="w-48 p-3 text-xs text-slate-400 overflow-auto" style={{ borderLeft: '1px solid #1e1e2e', background: '#0a0a0f' }}>
              <p className="text-slate-500 mb-2">Preview:</p>
              <pre className="whitespace-pre-wrap leading-relaxed">{preview}</pre>
              <button className="mt-3 text-cyan-400 hover:text-cyan-300" onClick={() => setPreview(null)}>✕ close</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
