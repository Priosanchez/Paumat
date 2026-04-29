import React, { useState } from 'react';
import { 
  FileText, Wrench, BookOpen, MessageSquare, Plus, Trash2, 
  Sparkles, RefreshCw, Wand2, Check
} from 'lucide-react';
import { STORY_TEMPLATES } from '../data.js';
import { GlowCard } from './UI.jsx';

export default function StorySection({
  story, setStory,
  storyMode, setStoryMode,    // 'narrative' | 'brief'
  dialogues, setDialogues,
  characters,                 // para vincular diálogos a personajes
  recommendation,             // {type, model, duration, mood, cameras, etc} | null
  loadingRec,
  onRequestRecommendation,
  onApplyRecommendation
}) {
  const addDialogue = () => {
    setDialogues([...dialogues, {
      id: `dlg_${Date.now()}`,
      characterId: '',  // referencia a personaje subido
      characterName: '', // texto libre si no hay personaje
      tone: '',
      line: ''
    }]);
  };

  const updateDialogue = (id, key, value) => {
    setDialogues(dialogues.map(d => d.id === id ? { ...d, [key]: value } : d));
  };

  const removeDialogue = (id) => {
    setDialogues(dialogues.filter(d => d.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Modo: narrativa vs brief */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setStoryMode('narrative')}
          className={`flex-1 p-3 rounded-md border transition-all flex items-center gap-2 ${
            storyMode === 'narrative' 
              ? 'bg-cyan-950/40 border-cyan-400 text-cyan-400' 
              : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600'
          }`}
        >
          <BookOpen size={16} />
          <div className="text-left">
            <div className="text-sm font-bold">Historia narrativa</div>
            <div className="text-[10px] opacity-70">Describe lo que pasa, como un guion</div>
          </div>
        </button>
        <button
          onClick={() => setStoryMode('brief')}
          className={`flex-1 p-3 rounded-md border transition-all flex items-center gap-2 ${
            storyMode === 'brief' 
              ? 'bg-cyan-950/40 border-cyan-400 text-cyan-400' 
              : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600'
          }`}
        >
          <Wrench size={16} />
          <div className="text-left">
            <div className="text-sm font-bold">Brief / Spec técnico</div>
            <div className="text-[10px] opacity-70">Instrucciones de qué necesitas</div>
          </div>
        </button>
      </div>

      {/* Caja de historia */}
      <div>
        <textarea
          value={story}
          onChange={(e) => setStory(e.target.value)}
          placeholder={storyMode === 'narrative' 
            ? "Ej: Una mujer detective entra en un apartamento abandonado a las 3 AM. Linterna en mano, escanea la sala. Encuentra una foto manchada de sangre en el suelo..."
            : "BRIEF TÉCNICO: Spot 8s vertical para Instagram. Marca de café premium. Tono cálido, target 30-45 urbano. Termina con plano del producto. Sin diálogo, música ambient jazz suave..."
          }
          className="w-full h-44 bg-zinc-950 border border-zinc-800 rounded-md p-4 text-sm focus:outline-none focus:border-cyan-400 resize-none"
        />
        <div className="grid grid-cols-2 gap-2 mt-2">
          <div className="text-xs text-zinc-500 font-mono">
            {story.length} car · {story.split(/\s+/).filter(Boolean).length} palabras
          </div>
          <div className="text-xs text-zinc-500 font-mono text-right">
            {storyMode === 'narrative' ? '💡 Acción + emociones + ritmo' : '🔧 Detalles técnicos + objetivos'}
          </div>
        </div>
      </div>

      {/* Plantillas */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-md p-4">
        <p className="text-xs text-zinc-500 mb-2 uppercase tracking-wider">Plantillas rápidas</p>
        <div className="flex flex-wrap gap-2">
          {STORY_TEMPLATES.map((t, i) => (
            <button
              key={i}
              onClick={() => {
                setStory(t.text);
                if (t.text.startsWith('BRIEF')) setStoryMode('brief');
                else setStoryMode('narrative');
              }}
              className="text-xs px-3 py-1.5 bg-zinc-900 hover:bg-cyan-950 border border-zinc-800 hover:border-cyan-600 rounded-full transition"
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Botón pedir recomendación */}
      {story.length > 30 && !recommendation && (
        <div className="flex justify-center">
          <button
            onClick={onRequestRecommendation}
            disabled={loadingRec}
            className="bg-cyan-950 hover:bg-cyan-900 border border-cyan-800 hover:border-cyan-400 text-cyan-400 px-5 py-2.5 rounded-md flex items-center gap-2 font-bold uppercase tracking-wider text-xs disabled:opacity-50"
          >
            {loadingRec ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
            {loadingRec ? 'Analizando...' : '✨ Pedir recomendación de IA'}
          </button>
        </div>
      )}

      {/* RECOMENDACIÓN RETROILUMINADA */}
      {recommendation && (
        <GlowCard color="#22d3ee">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-cyan-400 text-black p-2 rounded">
              <Sparkles size={18} />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-cyan-400 uppercase tracking-wider">Recomendado para tu historia</h3>
              <p className="text-xs text-zinc-400">Basado en el análisis del texto y mejores prácticas cinematográficas</p>
            </div>
            <button
              onClick={onRequestRecommendation}
              disabled={loadingRec}
              className="text-xs text-zinc-500 hover:text-cyan-400 flex items-center gap-1"
              title="Regenerar recomendación"
            >
              <RefreshCw size={12} className={loadingRec ? 'animate-spin' : ''} />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-3 text-xs">
            {recommendation.modelName && (
              <div className="bg-black/40 rounded p-2">
                <div className="text-[10px] text-zinc-500 uppercase">Modelo</div>
                <div className="font-bold">{recommendation.modelName}</div>
              </div>
            )}
            {recommendation.promptType && (
              <div className="bg-black/40 rounded p-2">
                <div className="text-[10px] text-zinc-500 uppercase">Tipo</div>
                <div className="font-bold">{recommendation.promptType}</div>
              </div>
            )}
            {recommendation.duration && (
              <div className="bg-black/40 rounded p-2">
                <div className="text-[10px] text-zinc-500 uppercase">Duración</div>
                <div className="font-bold">{recommendation.duration}s</div>
              </div>
            )}
            {recommendation.cameras?.length > 0 && (
              <div className="bg-black/40 rounded p-2 md:col-span-2">
                <div className="text-[10px] text-zinc-500 uppercase">Cámaras sugeridas</div>
                <div className="font-bold text-[11px]">{recommendation.cameras.join(', ')}</div>
              </div>
            )}
            {recommendation.moods?.length > 0 && (
              <div className="bg-black/40 rounded p-2">
                <div className="text-[10px] text-zinc-500 uppercase">Mood</div>
                <div className="font-bold text-[11px]">{recommendation.moods.join(', ')}</div>
              </div>
            )}
          </div>

          {recommendation.reasoning && (
            <p className="text-xs text-zinc-300 bg-black/40 rounded p-2 mb-3 italic">
              💭 {recommendation.reasoning}
            </p>
          )}

          <button
            onClick={onApplyRecommendation}
            className="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold py-2 rounded-md flex items-center justify-center gap-2 text-sm"
          >
            <Wand2 size={14} /> APLICAR RECOMENDACIÓN
          </button>
        </GlowCard>
      )}

      {/* DIÁLOGOS INTEGRADOS */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold flex items-center gap-2">
            <MessageSquare size={14} /> Diálogos <span className="text-zinc-500 font-normal">(opcional, vincula a personajes)</span>
          </label>
          <button
            onClick={addDialogue}
            className="text-xs bg-zinc-900 hover:bg-zinc-800 px-3 py-1.5 rounded-md border border-zinc-700 flex items-center gap-1"
          >
            <Plus size={12} /> AÑADIR LÍNEA
          </button>
        </div>

        {dialogues.length === 0 ? (
          <div className="border-2 border-dashed border-zinc-800 rounded-md p-4 text-center text-zinc-600 text-xs">
            Sin diálogos. Si tu escena los necesita, añádelos aquí. Si los vinculas a un personaje subido en Step 6, se aplicará identity lock + voz.
          </div>
        ) : (
          <div className="space-y-2">
            {dialogues.map((d, idx) => {
              const linkedChar = characters.find(c => c.id === d.characterId);
              return (
                <div key={d.id} className="bg-zinc-900 border border-zinc-800 rounded-md p-3">
                  <div className="grid grid-cols-12 gap-2 items-start">
                    <div className="col-span-12 md:col-span-3">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1 block">Personaje</label>
                      {characters.length > 0 ? (
                        <select
                          value={d.characterId}
                          onChange={(e) => {
                            const charId = e.target.value;
                            const char = characters.find(c => c.id === charId);
                            updateDialogue(d.id, 'characterId', charId);
                            if (char) updateDialogue(d.id, 'characterName', char.name);
                          }}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded p-1.5 text-xs focus:outline-none focus:border-cyan-400"
                        >
                          <option value="">— Sin vincular —</option>
                          {characters.map(c => (
                            <option key={c.id} value={c.id}>{c.name} {c.role && `(${c.role})`}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          value={d.characterName}
                          onChange={(e) => updateDialogue(d.id, 'characterName', e.target.value)}
                          placeholder="Nombre"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded p-1.5 text-xs focus:outline-none focus:border-cyan-400"
                        />
                      )}
                      {linkedChar && (
                        <div className="mt-1 flex items-center gap-1.5">
                          <img src={linkedChar.dataUrl} alt={linkedChar.name} className="w-6 h-6 rounded-full object-cover" />
                          <span className="text-[9px] text-cyan-400 truncate">vinculado</span>
                        </div>
                      )}
                    </div>
                    <div className="col-span-12 md:col-span-3">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1 block">Tono / Voz</label>
                      <input
                        type="text"
                        value={d.tone}
                        onChange={(e) => updateDialogue(d.id, 'tone', e.target.value)}
                        placeholder="susurro, grito, neutral..."
                        className="w-full bg-zinc-950 border border-zinc-800 rounded p-1.5 text-xs focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div className="col-span-11 md:col-span-5">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1 block">Línea</label>
                      <input
                        type="text"
                        value={d.line}
                        onChange={(e) => updateDialogue(d.id, 'line', e.target.value)}
                        placeholder="Lo que dice"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded p-1.5 text-xs focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div className="col-span-1 flex items-end justify-center pt-5">
                      <button
                        onClick={() => removeDialogue(d.id)}
                        className="text-zinc-500 hover:text-red-400 p-1"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
