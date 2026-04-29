import React from 'react';
import { PROFILES } from '../data.js';

export default function ProfileSelector({ onSelect }) {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6" style={{
      backgroundImage: "radial-gradient(circle at 30% 30%, rgba(34, 211, 238, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 70%, rgba(244, 114, 182, 0.08) 0%, transparent 50%)"
    }}>
      <div className="text-center mb-12">
        <div className="w-4 h-4 bg-cyan-400 rotate-45 mx-auto mb-4" />
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-2">
          PROMPT<span className="text-cyan-400">FORGE</span>
        </h1>
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Cinematic prompt engineering</p>
      </div>

      <div className="text-center mb-8">
        <p className="text-zinc-400 text-sm uppercase tracking-widest">Selecciona tu perfil</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl w-full">
        {PROFILES.map(p => (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className="group relative bg-zinc-950 border-2 border-zinc-900 hover:border-cyan-400 rounded-lg p-8 transition-all duration-300 overflow-hidden"
            style={{ '--accent': p.color }}
          >
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
              style={{ background: `radial-gradient(circle at 50% 50%, ${p.color} 0%, transparent 70%)` }}
            />
            <div className="relative">
              <div 
                className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-black border-2 transition-all group-hover:scale-110"
                style={{ 
                  borderColor: p.color, 
                  color: p.color,
                  background: `${p.color}10`
                }}
              >
                {p.icon}
              </div>
              <h2 className="text-xl font-bold text-white text-center mb-1">{p.name}</h2>
              <p className="text-[10px] uppercase tracking-widest text-zinc-500 text-center">{p.initials}</p>
            </div>
          </button>
        ))}
      </div>

      <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-700 mt-12">
        Powered by Claude · Tu historial se guarda en la nube
      </p>
    </div>
  );
}
