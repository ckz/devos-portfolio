'use client';

const specs = [
  { label: 'CPU',       value: 'Brain™ v2.0 @ 3.2 GHz (Overcaffeinated)' },
  { label: 'RAM',       value: '∞ GB (Stack Overflow Cache)' },
  { label: 'Storage',   value: '1 TB GitHub Repos' },
  { label: 'OS',        value: 'DevOS 1.0 (Unix-based)' },
  { label: 'Uptime',    value: '27 years, 3 months' },
  { label: 'Location',  value: 'Earth, Milky Way' },
  { label: 'Status',    value: '🟢 Available for hire' },
  { label: 'Bugs',      value: 'None (in production... probably)' },
];

export default function AboutApp() {
  return (
    <div className="p-6 h-full font-mono text-sm" style={{ color: '#e2e8f0' }}>
      <div className="flex gap-6 mb-6">
        {/* Avatar */}
        <div className="shrink-0 w-24 h-24 rounded-2xl flex items-center justify-center text-5xl"
          style={{ background: 'linear-gradient(135deg, #00D4FF22, #7c3aed22)', border: '1px solid #00D4FF44' }}>
          👨‍💻
        </div>
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#00D4FF' }}>Alex Rivers</h1>
          <p className="text-slate-400 mt-1">Full Stack Developer & AI Enthusiast</p>
          <p className="text-slate-500 text-xs mt-1">rivers.dev · he/him · building cool stuff since 1997</p>
          <div className="flex gap-2 mt-3">
            {['React', 'Next.js', 'TypeScript', 'Python'].map(t => (
              <span key={t} className="px-2 py-0.5 rounded text-xs"
                style={{ background: '#00D4FF15', border: '1px solid #00D4FF44', color: '#00D4FF' }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* System info */}
      <div className="rounded-lg p-4" style={{ background: '#0a0a0f', border: '1px solid #1e1e2e' }}>
        <p className="text-xs text-slate-500 mb-3">$ system_profiler SPHardwareDataType</p>
        {specs.map(s => (
          <div key={s.label} className="flex gap-2 text-xs py-0.5">
            <span className="w-24 shrink-0" style={{ color: '#00D4FF' }}>{s.label}:</span>
            <span className="text-slate-300">{s.value}</span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-slate-400 text-xs leading-relaxed">
        I turn coffee into code and ideas into products. Passionate about building fast,
        accessible, and delightful web experiences. When I&apos;m not shipping features,
        I&apos;m probably reading about distributed systems or arguing about tabs vs spaces.
      </p>
    </div>
  );
}
