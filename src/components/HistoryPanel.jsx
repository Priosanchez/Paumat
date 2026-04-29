import React, { useState, useEffect } from 'react';
import { 
  Folder, FolderPlus, FileText, Trash2, MessageSquare, Brain, 
  Search, Star, Calendar, Edit3, X, Check, ChevronDown, ChevronRight
} from 'lucide-react';
import { 
  getProjects, saveProjects, getProjectPrompts, saveProjectPrompts,
  getProfileMemory, saveProfileMemory
} from '../api-client.js';
import { PROFILES } from '../data.js';

export default function HistoryPanel({ profileId, onLoadPrompt, onClose }) {
  const profile = PROFILES.find(p => p.id === profileId);
  const [projects, setProjects] = useState([]);
  const [activeProject, setActiveProject] = useState(null);
  const [prompts, setPrompts] = useState([]);
  const [memory, setMemory] = useState(null);
  const [search, setSearch] = useState('');
  const [showMemory, setShowMemory] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [creatingProject, setCreatingProject] = useState(false);
  const [editingComment, setEditingComment] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAll();
  }, [profileId]);

  useEffect(() => {
    if (activeProject) loadPrompts();
  }, [activeProject]);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [p, m] = await Promise.all([
        getProjects(profileId),
        getProfileMemory(profileId)
      ]);
      setProjects(p);
      setMemory(m);
      if (p.length > 0 && !activeProject) setActiveProject(p[0].id);
    } catch (err) {
      console.error('Error loading history:', err);
    }
    setLoading(false);
  };

  const loadPrompts = async () => {
    if (!activeProject) return;
    try {
      const p = await getProjectPrompts(profileId, activeProject);
      setPrompts(p);
    } catch (err) {
      console.error('Error loading prompts:', err);
    }
  };

  const createProject = async () => {
    if (!newProjectName.trim()) return;
    const newProject = {
      id: `proj_${Date.now()}`,
      name: newProjectName.trim(),
      createdAt: Date.now()
    };
    const next = [...projects, newProject];
    setProjects(next);
    await saveProjects(profileId, next);
    setActiveProject(newProject.id);
    setNewProjectName('');
    setCreatingProject(false);
  };

  const deleteProject = async (projId) => {
    if (!confirm('¿Borrar proyecto y todos sus prompts?')) return;
    const next = projects.filter(p => p.id !== projId);
    setProjects(next);
    await saveProjects(profileId, next);
    if (activeProject === projId) setActiveProject(next[0]?.id || null);
  };

  const deletePrompt = async (promptId) => {
    if (!confirm('¿Borrar este prompt?')) return;
    const next = prompts.filter(p => p.id !== promptId);
    setPrompts(next);
    await saveProjectPrompts(profileId, activeProject, next);
  };

  const toggleFavorite = async (promptId) => {
    const next = prompts.map(p => p.id === promptId ? { ...p, favorite: !p.favorite } : p);
    setPrompts(next);
    await saveProjectPrompts(profileId, activeProject, next);
  };

  const saveComment = async (promptId) => {
    const next = prompts.map(p => p.id === promptId ? { ...p, comment: commentText } : p);
    setPrompts(next);
    await saveProjectPrompts(profileId, activeProject, next);
    
    // Actualizar memoria del perfil con el comentario
    if (commentText.trim() && memory) {
      const updatedMem = { 
        ...memory, 
        notesCount: (memory.notesCount || 0) + 1,
        successfulPatterns: [
          ...(memory.successfulPatterns || []),
          { promptId, comment: commentText, timestamp: Date.now() }
        ].slice(-30) // mantener últimas 30
      };
      setMemory(updatedMem);
      await saveProfileMemory(profileId, updatedMem);
    }
    
    setEditingComment(null);
    setCommentText('');
  };

  const filteredPrompts = prompts.filter(p => 
    !search || 
    p.story?.toLowerCase().includes(search.toLowerCase()) ||
    p.generatedPrompt?.toLowerCase().includes(search.toLowerCase()) ||
    p.comment?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-40 bg-black/90 backdrop-blur-md p-4 overflow-auto">
      <div className="max-w-7xl mx-auto bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden">
        {/* Header */}
        <div className="border-b border-zinc-800 p-4 flex items-center justify-between sticky top-0 bg-zinc-950 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-black border-2"
              style={{ borderColor: profile.color, color: profile.color }}>
              {profile.icon}
            </div>
            <div>
              <h2 className="text-lg font-bold">{profile.name}</h2>
              <p className="text-[10px] uppercase tracking-widest text-zinc-500">Historial & memoria</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setShowMemory(!showMemory)}
              className="text-xs bg-zinc-900 hover:bg-zinc-800 px-3 py-1.5 rounded-md border border-zinc-700 flex items-center gap-1"
            >
              <Brain size={12} /> {showMemory ? 'Ocultar memoria' : 'Ver memoria'}
            </button>
            <button onClick={onClose} className="text-zinc-500 hover:text-white p-1.5 rounded">
              <X size={18} />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-zinc-500">Cargando...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[500px]">
            {/* Sidebar proyectos */}
            <aside className="md:col-span-3 border-r border-zinc-800 p-3">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs uppercase tracking-widest text-zinc-400 font-bold">Proyectos</span>
                <button 
                  onClick={() => setCreatingProject(true)}
                  className="text-cyan-400 hover:bg-cyan-950 p-1 rounded"
                >
                  <FolderPlus size={14} />
                </button>
              </div>

              {creatingProject && (
                <div className="mb-3 p-2 border border-cyan-800 rounded">
                  <input
                    autoFocus
                    type="text"
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && createProject()}
                    placeholder="Nombre proyecto"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded p-1.5 text-xs focus:outline-none focus:border-cyan-400 mb-2"
                  />
                  <div className="flex gap-1">
                    <button onClick={createProject} className="flex-1 text-[10px] bg-cyan-400 text-black py-1 rounded font-bold">
                      Crear
                    </button>
                    <button onClick={() => { setCreatingProject(false); setNewProjectName(''); }} className="text-[10px] bg-zinc-800 px-2 py-1 rounded">
                      Cancelar
                    </button>
                  </div>
                </div>
              )}

              {projects.length === 0 ? (
                <p className="text-[10px] text-zinc-600 text-center py-4">Sin proyectos. Crea el primero ↑</p>
              ) : (
                <div className="space-y-1">
                  {projects.map(proj => (
                    <div key={proj.id} className={`flex items-center group rounded ${activeProject === proj.id ? 'bg-cyan-950/40 border border-cyan-800' : 'hover:bg-zinc-900'}`}>
                      <button
                        onClick={() => setActiveProject(proj.id)}
                        className="flex-1 text-left p-2 text-xs flex items-center gap-2"
                      >
                        <Folder size={12} className={activeProject === proj.id ? 'text-cyan-400' : 'text-zinc-500'} />
                        <span className="truncate">{proj.name}</span>
                      </button>
                      <button
                        onClick={() => deleteProject(proj.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-zinc-500 hover:text-red-400"
                      >
                        <Trash2 size={10} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </aside>

            {/* Contenido principal */}
            <main className="md:col-span-9 p-4">
              {showMemory && memory ? (
                // VISTA MEMORIA
                <div>
                  <h3 className="text-base font-bold mb-3 flex items-center gap-2">
                    <Brain className="text-cyan-400" size={18} />
                    Memoria del perfil
                  </h3>
                  <p className="text-xs text-zinc-400 mb-4">
                    La app aprende de cómo trabajas. Estos datos se incluyen automáticamente como contexto en cada nuevo prompt.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-zinc-900 border border-zinc-800 rounded p-3">
                      <p className="text-[10px] uppercase tracking-wider text-cyan-400 font-bold mb-2">Estadísticas</p>
                      <div className="space-y-1 text-xs">
                        <div>Comentarios añadidos: <span className="text-white font-bold">{memory.notesCount || 0}</span></div>
                        <div>Patrones exitosos guardados: <span className="text-white font-bold">{memory.successfulPatterns?.length || 0}</span></div>
                      </div>
                    </div>

                    <div className="bg-zinc-900 border border-zinc-800 rounded p-3">
                      <p className="text-[10px] uppercase tracking-wider text-cyan-400 font-bold mb-2">Notas de preferencias</p>
                      <textarea
                        value={memory.preferences || ''}
                        onChange={(e) => setMemory({ ...memory, preferences: e.target.value })}
                        onBlur={() => saveProfileMemory(profileId, memory)}
                        placeholder="Aquí puedes anotar tus preferencias de trabajo: estilos favoritos, géneros que más haces, modelo que más usas..."
                        className="w-full h-24 bg-zinc-950 border border-zinc-800 rounded p-2 text-xs focus:outline-none focus:border-cyan-400 resize-none"
                      />
                    </div>
                  </div>

                  {memory.successfulPatterns?.length > 0 && (
                    <div className="mt-4">
                      <p className="text-[10px] uppercase tracking-wider text-cyan-400 font-bold mb-2">Patrones que han funcionado</p>
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {memory.successfulPatterns.slice().reverse().map((sp, idx) => (
                          <div key={idx} className="bg-zinc-900 border border-zinc-800 rounded p-2">
                            <p className="text-[10px] text-zinc-500 mb-1">{new Date(sp.timestamp).toLocaleDateString()}</p>
                            <p className="text-xs text-zinc-300">"{sp.comment}"</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : !activeProject ? (
                <div className="p-12 text-center text-zinc-500">
                  Crea o selecciona un proyecto para ver sus prompts
                </div>
              ) : (
                // VISTA PROMPTS DEL PROYECTO
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-bold">
                      {projects.find(p => p.id === activeProject)?.name}
                    </h3>
                    <div className="relative">
                      <Search size={14} className="absolute left-2.5 top-2.5 text-zinc-500" />
                      <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar..."
                        className="bg-zinc-900 border border-zinc-800 rounded pl-8 pr-3 py-1.5 text-xs w-48 focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  {filteredPrompts.length === 0 ? (
                    <div className="p-12 text-center text-zinc-600 text-sm border-2 border-dashed border-zinc-800 rounded">
                      <FileText className="mx-auto mb-2" size={28} />
                      No hay prompts en este proyecto. Genera uno nuevo desde la app.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {filteredPrompts.slice().reverse().map(p => (
                        <div key={p.id} className="bg-zinc-900 border border-zinc-800 rounded p-3 hover:border-zinc-700">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] bg-cyan-950 text-cyan-400 px-1.5 py-0.5 rounded">
                                  {p.modelName || p.model}
                                </span>
                                {p.duration && <span className="text-[10px] bg-zinc-800 px-1.5 py-0.5 rounded">{p.duration}s</span>}
                                {p.aspectRatio && <span className="text-[10px] bg-zinc-800 px-1.5 py-0.5 rounded">{p.aspectRatio}</span>}
                                <span className="text-[10px] text-zinc-500 ml-auto">
                                  {new Date(p.timestamp).toLocaleDateString()} {new Date(p.timestamp).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}
                                </span>
                              </div>
                              <p className="text-xs text-zinc-300 mb-1 line-clamp-2">
                                <span className="text-zinc-500">Story:</span> {p.story}
                              </p>
                              {p.comment && (
                                <div className="mt-2 bg-zinc-950 border-l-2 border-cyan-700 p-2">
                                  <p className="text-[10px] text-cyan-400 uppercase tracking-wider mb-1">💬 Comentario post-uso</p>
                                  <p className="text-xs text-zinc-300">{p.comment}</p>
                                </div>
                              )}
                              {editingComment === p.id ? (
                                <div className="mt-2">
                                  <textarea
                                    autoFocus
                                    value={commentText}
                                    onChange={(e) => setCommentText(e.target.value)}
                                    placeholder="¿Cómo fue? Funcionó bien? ¿Qué cambiarías?"
                                    className="w-full bg-zinc-950 border border-cyan-800 rounded p-2 text-xs focus:outline-none focus:border-cyan-400 resize-none h-20"
                                  />
                                  <div className="flex gap-2 mt-1">
                                    <button onClick={() => saveComment(p.id)} className="text-[10px] bg-cyan-400 text-black px-2 py-1 rounded font-bold flex items-center gap-1">
                                      <Check size={10} /> Guardar
                                    </button>
                                    <button onClick={() => { setEditingComment(null); setCommentText(''); }} className="text-[10px] bg-zinc-800 px-2 py-1 rounded">
                                      Cancelar
                                    </button>
                                  </div>
                                </div>
                              ) : null}
                            </div>
                            <div className="flex flex-col gap-1">
                              <button
                                onClick={() => toggleFavorite(p.id)}
                                className={`p-1.5 rounded ${p.favorite ? 'text-yellow-400' : 'text-zinc-600 hover:text-yellow-400'}`}
                                title="Favorito"
                              >
                                <Star size={12} fill={p.favorite ? 'currentColor' : 'none'} />
                              </button>
                              <button
                                onClick={() => onLoadPrompt(p)}
                                className="p-1.5 rounded text-zinc-500 hover:text-cyan-400"
                                title="Cargar"
                              >
                                <FileText size={12} />
                              </button>
                              <button
                                onClick={() => { setEditingComment(p.id); setCommentText(p.comment || ''); }}
                                className="p-1.5 rounded text-zinc-500 hover:text-cyan-400"
                                title="Comentar"
                              >
                                <MessageSquare size={12} />
                              </button>
                              <button
                                onClick={() => deletePrompt(p.id)}
                                className="p-1.5 rounded text-zinc-500 hover:text-red-400"
                                title="Borrar"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </main>
          </div>
        )}
      </div>
    </div>
  );
}
