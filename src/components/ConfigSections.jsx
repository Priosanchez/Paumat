import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';
import {
  CAMERA_BODIES, LENS_TYPES, FOCAL_LENGTHS, APERTURES, FILM_STOCKS,
  CAMERA_MOVEMENTS, LIGHTING_SETUPS, LIGHTING_TONES, VISUAL_MOODS,
  refImage
} from '../data.js';
import { Card, Pill } from './UI.jsx';

// ============= CAMERA SECTION =============
export function CameraSection({ cfg, setter }) {
  const toggle = (k, v) => {
    const arr = cfg[k] || [];
    const next = arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];
    setter(k, next);
  };

  // Agrupar movimientos por categoría
  const groupedMovements = CAMERA_MOVEMENTS.reduce((acc, m) => {
    (acc[m.group] = acc[m.group] || []).push(m);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {/* Cuerpos */}
      <div>
        <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">📷 Cuerpo de cámara</label>
        {CAMERA_BODIES.map(group => (
          <div key={group.group} className="mb-3">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1.5 font-bold">{group.group}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {group.items.map(c => (
                <Card key={c.id} active={cfg.cameraBody === c.id} onClick={() => setter('cameraBody', cfg.cameraBody === c.id ? '' : c.id)}>
                  <div className="font-bold text-xs">{c.name}</div>
                  <div className="text-[10px] text-zinc-500 mt-0.5">{c.desc}</div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Lente */}
      <div>
        <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">🔭 Tipo de lente</label>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {LENS_TYPES.map(l => (
            <Card key={l.id} active={cfg.lensType === l.id} onClick={() => setter('lensType', cfg.lensType === l.id ? '' : l.id)}>
              <div className="font-bold text-xs">{l.name}</div>
              <div className="text-[10px] text-zinc-500 mt-0.5">{l.desc}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Focal + Apertura */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">🎯 Focal</label>
          <div className="flex flex-wrap gap-1.5">
            {FOCAL_LENGTHS.map(f => (
              <Pill key={f.id} active={cfg.focalLength === f.id} onClick={() => setter('focalLength', cfg.focalLength === f.id ? '' : f.id)} small>
                {f.name}
              </Pill>
            ))}
          </div>
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">⭕ Apertura</label>
          <div className="flex flex-wrap gap-1.5">
            {APERTURES.map(a => (
              <Pill key={a.id} active={cfg.aperture === a.id} onClick={() => setter('aperture', cfg.aperture === a.id ? '' : a.id)} small>
                {a.name}
              </Pill>
            ))}
          </div>
        </div>
      </div>

      {/* Film stock */}
      <div>
        <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">🎞 Film stock</label>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {FILM_STOCKS.map(f => (
            <Card key={f.id} active={cfg.filmStock === f.id} onClick={() => setter('filmStock', cfg.filmStock === f.id ? '' : f.id)}>
              <div className="font-bold text-xs">{f.name}</div>
              <div className="text-[10px] text-zinc-500 mt-0.5">{f.desc}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Movimientos AGRUPADOS - 75+ */}
      <div>
        <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">
          🎬 Movimientos cámara <span className="text-zinc-500 font-normal">(múltiple, {(cfg.cameraMovement || []).length} sel.)</span>
        </label>
        {Object.entries(groupedMovements).map(([groupName, items]) => (
          <div key={groupName} className="mb-3">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1.5 font-bold">{groupName}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {items.map(m => (
                <Card key={m.id} active={(cfg.cameraMovement || []).includes(m.id)} onClick={() => toggle('cameraMovement', m.id)}>
                  <div className="font-bold text-xs">{m.name}</div>
                  <div className="text-[10px] text-zinc-500 mt-0.5">{m.desc}</div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============= LIGHTING SECTION (con multi-select y refs visuales) =============
export function LightingSection({ cfg, setter }) {
  const [previewLight, setPreviewLight] = useState(null);

  const toggle = (k, v) => {
    const arr = cfg[k] || [];
    const next = arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];
    if (next.length <= 3) setter(k, next); // máximo 3
  };

  const groupedLights = LIGHTING_SETUPS.reduce((acc, l) => {
    (acc[l.group] = acc[l.group] || []).push(l);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div>
        <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">
          💡 Setup de iluminación <span className="text-zinc-500 font-normal">(hasta 3, {(cfg.lightingSetup || []).length}/3 sel.)</span>
        </label>
        <p className="text-[10px] text-zinc-600 mb-3">💡 Click en el ojo 👁 para ver imagen de referencia</p>

        {Object.entries(groupedLights).map(([groupName, items]) => (
          <div key={groupName} className="mb-3">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1.5 font-bold">{groupName}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {items.map(l => {
                const arr = cfg.lightingSetup || [];
                const isActive = arr.includes(l.id);
                return (
                  <div key={l.id} className={`relative text-left p-3 rounded-md border transition-all ${
                    isActive
                      ? 'bg-cyan-950/40 border-cyan-400 ring-1 ring-cyan-400'
                      : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-600'
                  }`}>
                    <button onClick={() => toggle('lightingSetup', l.id)} className="block w-full text-left pr-7">
                      <div className="font-bold text-xs">{l.name}</div>
                      <div className="text-[10px] text-zinc-500 mt-0.5">{l.desc}</div>
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); setPreviewLight(l); }}
                      className="absolute top-2 right-2 p-1 rounded hover:bg-cyan-950 text-zinc-500 hover:text-cyan-400"
                      title="Ver referencia"
                    >
                      <Eye size={12} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Tonalidad */}
      <div>
        <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">🎨 Tonalidad</label>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {LIGHTING_TONES.map(t => (
            <button
              key={t.id}
              onClick={() => setter('lightingTone', cfg.lightingTone === t.id ? '' : t.id)}
              className={`p-2 rounded-md border transition-all flex flex-col items-center gap-1 ${
                cfg.lightingTone === t.id ? 'border-cyan-400 ring-1 ring-cyan-400' : 'border-zinc-800 hover:border-zinc-600'
              }`}
            >
              <div className="w-7 h-7 rounded-full" style={{ backgroundColor: t.color }} />
              <span className="text-[9px] text-zinc-400 text-center leading-tight">{t.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Color temp + mood libre */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">🌡 Color temp: <span className="text-white">{cfg.colorTemp || 5600}K</span></label>
          <input type="range" min="2000" max="10000" step="100" value={cfg.colorTemp || 5600} onChange={(e) => setter('colorTemp', parseInt(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">Mood luz (libre)</label>
          <input type="text" value={cfg.lightingMood || ''} onChange={(e) => setter('lightingMood', e.target.value)} placeholder="dreamy haze, harsh contrast..." className="w-full bg-zinc-950 border border-zinc-800 rounded-md p-2 text-sm focus:outline-none focus:border-cyan-400" />
        </div>
      </div>

      {/* MODAL preview imagen de referencia */}
      {previewLight && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setPreviewLight(null)}>
          <div className="bg-zinc-950 border border-cyan-900 rounded-lg max-w-md w-full overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="relative">
              <img 
                src={refImage(previewLight.refKeyword)} 
                alt={previewLight.name}
                className="w-full h-64 object-cover"
                onError={(e) => { e.target.src = `https://via.placeholder.com/400x250/0a0a0a/22d3ee?text=${encodeURIComponent(previewLight.name)}`; }}
              />
              <button onClick={() => setPreviewLight(null)} className="absolute top-2 right-2 bg-black/70 p-1.5 rounded hover:bg-red-900">
                <X size={16} />
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-base mb-1">{previewLight.name}</h3>
              <p className="text-xs text-zinc-400">{previewLight.desc}</p>
              <p className="text-[10px] text-zinc-600 mt-2 italic">Imagen de referencia desde Unsplash</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============= MOOD SECTION (con refs visuales) =============
export function MoodSection({ cfg, setter }) {
  const [previewMood, setPreviewMood] = useState(null);

  const toggle = (k, v) => {
    const arr = cfg[k] || [];
    const next = arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];
    setter(k, next);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">
          ✨ Estilo visual <span className="text-zinc-500 font-normal">(múltiple, {(cfg.visualMood || []).length} sel.)</span>
        </label>
        <p className="text-[10px] text-zinc-600 mb-3">💡 Click en el ojo 👁 para ver imagen de referencia</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {VISUAL_MOODS.map(v => {
            const isActive = (cfg.visualMood || []).includes(v.id);
            return (
              <div key={v.id} className={`relative text-left p-3 rounded-md border transition-all ${
                isActive ? 'bg-cyan-950/40 border-cyan-400 ring-1 ring-cyan-400' : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-600'
              }`}>
                <button onClick={() => toggle('visualMood', v.id)} className="block w-full text-left pr-7">
                  <div className="font-bold text-xs">{v.name}</div>
                  <div className="text-[10px] text-zinc-500 mt-0.5">{v.desc}</div>
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setPreviewMood(v); }}
                  className="absolute top-2 right-2 p-1 rounded hover:bg-cyan-950 text-zinc-500 hover:text-cyan-400"
                  title="Ver referencia"
                >
                  <Eye size={12} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">Paleta libre</label>
          <input type="text" value={cfg.colorPalette || ''} onChange={(e) => setter('colorPalette', e.target.value)} placeholder="teal & orange, monochrome blue..." className="w-full bg-zinc-950 border border-zinc-800 rounded-md p-2 text-sm focus:outline-none focus:border-cyan-400" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">Refs estilo (texto)</label>
          <input type="text" value={cfg.moodReferenceText || ''} onChange={(e) => setter('moodReferenceText', e.target.value)} placeholder="Roger Deakins, A24 horror..." className="w-full bg-zinc-950 border border-zinc-800 rounded-md p-2 text-sm focus:outline-none focus:border-cyan-400" />
        </div>
      </div>

      {previewMood && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setPreviewMood(null)}>
          <div className="bg-zinc-950 border border-cyan-900 rounded-lg max-w-md w-full overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="relative">
              <img 
                src={refImage(previewMood.refKeyword)}
                alt={previewMood.name}
                className="w-full h-64 object-cover"
                onError={(e) => { e.target.src = `https://via.placeholder.com/400x250/0a0a0a/22d3ee?text=${encodeURIComponent(previewMood.name)}`; }}
              />
              <button onClick={() => setPreviewMood(null)} className="absolute top-2 right-2 bg-black/70 p-1.5 rounded hover:bg-red-900">
                <X size={16} />
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-base mb-1">{previewMood.name}</h3>
              <p className="text-xs text-zinc-400">{previewMood.desc}</p>
              <p className="text-[10px] text-zinc-600 mt-2 italic">Imagen de referencia desde Unsplash</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
