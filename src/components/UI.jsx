import React from 'react';

export function Pill({ active, onClick, children, small = false }) {
  return (
    <button
      onClick={onClick}
      className={`${small ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm'} rounded-full border transition-all font-mono ${
        active
          ? 'bg-cyan-400 text-black border-cyan-400 font-bold'
          : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-cyan-600 hover:text-cyan-400'
      }`}
    >
      {children}
    </button>
  );
}

export function Card({ active, onClick, children, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`text-left p-3 rounded-md border transition-all ${
        active
          ? 'bg-cyan-950/40 border-cyan-400 ring-1 ring-cyan-400'
          : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-600'
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function SectionHeader({ num, title, subtitle, icon: Icon }) {
  return (
    <div className="mb-6 border-b border-zinc-800 pb-4">
      <div className="flex items-center gap-3">
        {num && <div className="text-4xl font-mono text-cyan-400 font-bold">0{num}</div>}
        {Icon && <Icon className="text-cyan-400" size={28} />}
        <div>
          <h2 className="text-2xl font-bold uppercase tracking-tight">{title}</h2>
          {subtitle && <p className="text-sm text-zinc-500 font-mono">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}

export function GlowCard({ children, color = '#22d3ee', className = '' }) {
  return (
    <div 
      className={`relative rounded-lg border-2 p-5 ${className}`}
      style={{ 
        borderColor: color,
        background: `linear-gradient(135deg, ${color}10 0%, transparent 100%)`,
        boxShadow: `0 0 30px ${color}30, inset 0 0 20px ${color}10`
      }}
    >
      <div 
        className="absolute -top-px -left-px -right-px h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />
      {children}
    </div>
  );
}
