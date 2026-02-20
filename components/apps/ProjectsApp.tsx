'use client';

const projects = [
  {
    name: 'NeuralChat',
    desc: 'Real-time AI chat platform with multi-model support, streaming responses, and conversation memory.',
    stack: ['Next.js', 'OpenAI', 'Redis', 'PostgreSQL'],
    stars: 1247,
    status: '🟢 Live',
    emoji: '🤖',
    github: 'https://github.com',
    live: 'https://example.com/neuralchat',
  },
  {
    name: 'PixelForge',
    desc: 'Browser-based pixel art editor with layers, animation timeline, and one-click export to GIF/PNG.',
    stack: ['React', 'Canvas API', 'Zustand', 'Vite'],
    stars: 892,
    status: '🟢 Live',
    emoji: '🎨',
    github: 'https://github.com',
    live: 'https://example.com/pixelforge',
  },
  {
    name: 'FlowDB',
    desc: 'Visual database schema designer with auto-generated migrations, ER diagrams, and team collaboration.',
    stack: ['TypeScript', 'Node.js', 'D3.js', 'Prisma'],
    stars: 634,
    status: '🟡 Beta',
    emoji: '🗄️',
    github: 'https://github.com',
    live: 'https://example.com/flowdb',
  },
  {
    name: 'DevOS',
    desc: 'This portfolio. An interactive fake OS built to showcase frontend skills. Meta, right?',
    stack: ['Next.js', 'Framer Motion', 'Tailwind', 'TypeScript'],
    stars: 421,
    status: '🟢 Live',
    emoji: '💻',
    github: 'https://github.com',
    live: 'https://example.com/devos',
  },
];

export default function ProjectsApp() {
  return (
    <div className="p-4 font-mono text-sm overflow-auto h-full" style={{ color: '#e2e8f0' }}>
      <p className="text-xs text-slate-500 mb-4">$ ls -la ~/projects/ | sort -k5 -rn</p>
      <div className="grid gap-3">
        {projects.map(p => (
          <div key={p.name} className="rounded-lg p-4 transition-all hover:border-cyan-500/40"
            style={{ background: '#0a0a0f', border: '1px solid #1e1e2e' }}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{p.emoji}</span>
                <span className="font-bold" style={{ color: '#00D4FF' }}>{p.name}</span>
                <span className="text-xs text-slate-500">{p.status}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <span>⭐</span><span>{p.stars}</span>
              </div>
            </div>
            <p className="text-slate-400 text-xs mb-3 leading-relaxed">{p.desc}</p>
            <div className="flex items-center justify-between">
              <div className="flex gap-1 flex-wrap">
                {p.stack.map(t => (
                  <span key={t} className="px-1.5 py-0.5 rounded text-xs"
                    style={{ background: '#7c3aed15', border: '1px solid #7c3aed44', color: '#a78bfa' }}>
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-2 text-xs">
                <a href={p.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">GitHub ↗</a>
                <a href={p.live} target="_blank" rel="noreferrer" className="hover:text-cyan-300 transition-colors" style={{ color: '#00D4FF' }}>Live ↗</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
