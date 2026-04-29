import React, { useState, useEffect, useRef } from 'react';
import {
  Film, Camera, Lightbulb, Sparkles, Users, MapPin, Code, Copy, Check,
  RefreshCw, Settings2, Layers, Plus, Trash2, Upload, Image as ImageIcon,
  FolderOpen, History, LogOut, Save
} from 'lucide-react';
import {
  MODELS, PROMPT_TYPES, CAMERA_BODIES, LENS_TYPES, FOCAL_LENGTHS, APERTURES,
  FILM_STOCKS, CAMERA_MOVEMENTS, LIGHTING_SETUPS, LIGHTING_TONES, VISUAL_MOODS,
  PROFILES
} from './data.js';
import { 
  callClaude, analyzeImage,
  getProjects, saveProjects, getProjectPrompts, saveProjectPrompts,
  getProfileMemory, saveProfileMemory, getCharacters, saveCharacters,
  getLocations, saveLocations
} from './api-client.js';
import ProfileSelector from './components/ProfileSelector.jsx';
import { Pill, Card, SectionHeader, GlowCard } from './components/UI.jsx';
import { CameraSection, LightingSection, MoodSection } from './components/ConfigSections.jsx';
import HistoryPanel from './components/HistoryPanel.jsx';
import StorySection from './components/StorySection.jsx';

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  // ----- Perfil activo -----
  const [profileId, setProfileId] = useState(() => localStorage.getItem('pf:activeProfile') || null);
  const profile = PROFILES.find(p => p.id === profileId);

  // ----- Estado principal -----
  const [step, setStep] = useState(1);
  const [story, setStory] = useState('');
  const [storyMode, setStoryMode] = useState('narrative'); // 'narrative' | 'brief'
  const [model, setModel] = useState('seedance-2');
  const [promptType, setPromptType] = useState('basic');
  const [duration, setDuration] = useState(8);
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [outputFormat, setOutputFormat] = useState('text');
  const [shotMode, setShotMode] = useState('auto'); // auto | manual
  const [numShots, setNumShots] = useState(3);
  const [shots, setShots] = useState([]);
  const [globalConfig, setGlobalConfig] = useState({
    cameraBody: '', lensType: '', focalLength: '', aperture: '', filmStock: '',
    cameraMovement: [], lightingSetup: [], lightingTone: '', colorTemp: 5600,
    lightingMood: '', visualMood: [], colorPalette: '', moodReferenceText: ''
  });

  // ----- Step 6: personajes y locaciones -----
  const [characters, setCharacters] = useState([]); // local working set
  const [locations, setLocations] = useState([]);
  const [dialogues, setDialogues] = useState([]);

  // ----- Step 7: extras -----
  const [extraDirections, setExtraDirections] = useState('');
  const [excludePrompt, setExcludePrompt] = useState('');

  // ----- Generación -----
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  // ----- Recomendación brillante -----
  const [recommendation, setRecommendation] = useState(null);
  const [loadingRec, setLoadingRec] = useState(false);

  // ----- Memoria del perfil -----
  const [profileMemory, setProfileMemory] = useState(null);

  // ----- Proyectos / historial -----
  const [showHistory, setShowHistory] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [activeProjectName, setActiveProjectName] = useState('');
  const [showProjectModal, setShowProjectModal] = useState(false);

  // ============= SETTERS =============
  const setGlobal = (key, value) => setGlobalConfig(prev => ({ ...prev, [key]: value }));

  // ============= EFECTOS =============
  useEffect(() => {
    if (profileId) {
      localStorage.setItem('pf:activeProfile', profileId);
      loadProfileData();
    }
  }, [profileId]);

  const loadProfileData = async () => {
    try {
      const [mem, chars, locs, projects] = await Promise.all([
        getProfileMemory(profileId),
        getCharacters(profileId),
        getLocations(profileId),
        getProjects(profileId)
      ]);
      setProfileMemory(mem);
      setCharacters(chars);
      setLocations(locs);
      // Si no hay proyecto activo, elegir el más reciente
      if (!activeProjectId && projects.length > 0) {
        setActiveProjectId(projects[0].id);
        setActiveProjectName(projects[0].name);
      }
    } catch (err) {
      console.error('Error cargando perfil:', err);
    }
  };

  // ============= AJUSTES SEGÚN MODELO =============
  useEffect(() => {
    const m = MODELS[model];
    if (!m) return;
    if (duration > m.maxDuration) setDuration(m.maxDuration);
    if (!m.formats.includes(outputFormat)) setOutputFormat(m.formats[0]);
    if (numShots > m.multiShot) setNumShots(m.multiShot);
  }, [model]);

  // Ajusta shots cuando cambia numShots
  useEffect(() => {
    if (shots.length !== numShots) {
      const next = Array.from({ length: numShots }, (_, i) => 
        shots[i] || { 
          id: i, action: '', cameraMovement: '', focalLength: '', shotSize: '',
          duration: Math.round((duration / numShots) * 10) / 10
        }
      );
      setShots(next);
    }
  }, [numShots, duration]);

  // ============= HANDLERS PERFIL / PROYECTO =============
  const handleLogout = () => {
    setProfileId(null);
    localStorage.removeItem('pf:activeProfile');
    setRecommendation(null);
    setStory('');
    setActiveProjectId(null);
  };

  const switchProfile = () => {
    if (confirm('¿Cambiar de perfil? Se perderá el progreso actual no guardado.')) {
      handleLogout();
    }
  };

  // ============= RECOMENDACIÓN AI =============
  const requestRecommendation = async () => {
    if (story.trim().length < 30) return;
    setLoadingRec(true);
    setRecommendation(null);
    try {
      const memContext = profileMemory?.preferences?.trim() 
        ? `\nPREFERENCIAS DEL USUARIO (memoria de perfil):\n${profileMemory.preferences}\n${profileMemory.successfulPatterns?.length > 0 ? '\nPATRONES PREVIOS EXITOSOS:\n' + profileMemory.successfulPatterns.slice(-5).map(p => '- ' + p.comment).join('\n') : ''}`
        : '';

      const sys = `Eres un experto en cinematografía y generación de prompts para video AI. Analizas una historia o brief y recomiendas la configuración óptima.${memContext}

Responde SOLO con JSON válido (sin markdown, sin texto extra):
{
  "modelId": "seedance-2|kling-3|veo-3|sora-2|runway-4|hailuo-2",
  "modelName": "nombre legible",
  "promptTypeId": "basic|multishot|transformation|pov|dialogue|product-ad|action|music-video|documentary|experimental",
  "promptType": "tipo legible",
  "duration": número entre 4 y 15,
  "cameras": ["array de 2-3 movimientos cámara legibles"],
  "moods": ["array de 1-3 moods visuales legibles"],
  "lighting": ["array de 1-2 setups de iluminación legibles"],
  "reasoning": "explicación corta en español de por qué"
}`;

      const userMsg = `${storyMode === 'brief' ? 'BRIEF TÉCNICO' : 'HISTORIA'}:\n${story}\n\nRecomienda la mejor configuración cinematográfica.`;
      
      const data = await callClaude({
        messages: [{ role: 'user', content: userMsg }],
        system: sys,
        max_tokens: 800
      });

      const text = data.content?.[0]?.text || '';
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('No JSON in response');
      const rec = JSON.parse(jsonMatch[0]);
      setRecommendation(rec);
    } catch (err) {
      setError('No se pudo generar recomendación: ' + err.message);
    }
    setLoadingRec(false);
  };

  const applyRecommendation = () => {
    if (!recommendation) return;
    if (recommendation.modelId && MODELS[recommendation.modelId]) setModel(recommendation.modelId);
    if (recommendation.promptTypeId && PROMPT_TYPES[recommendation.promptTypeId]) setPromptType(recommendation.promptTypeId);
    if (recommendation.duration) setDuration(Math.min(recommendation.duration, MODELS[model]?.maxDuration || 10));
    
    // Movimientos de cámara - intentar matchear por nombre
    if (recommendation.cameras?.length) {
      const matchedIds = recommendation.cameras
        .map(name => CAMERA_MOVEMENTS.find(c => c.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(c.name.toLowerCase().split(' ')[0]))?.id)
        .filter(Boolean);
      if (matchedIds.length) setGlobal('cameraMovement', matchedIds);
    }
    // Moods
    if (recommendation.moods?.length) {
      const matchedIds = recommendation.moods
        .map(name => VISUAL_MOODS.find(m => m.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(m.name.toLowerCase().split(' ')[0]))?.id)
        .filter(Boolean);
      if (matchedIds.length) setGlobal('visualMood', matchedIds);
    }
    // Lighting
    if (recommendation.lighting?.length) {
      const matchedIds = recommendation.lighting
        .map(name => LIGHTING_SETUPS.find(l => l.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(l.name.toLowerCase().split(' ')[0]))?.id)
        .filter(Boolean)
        .slice(0, 3);
      if (matchedIds.length) setGlobal('lightingSetup', matchedIds);
    }

    // Avanza al step 2
    setStep(2);
  };

  // ============= IMAGE UPLOAD =============
  const fileToDataUrl = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const handleCharImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    let analysis = '';
    try {
      analysis = await analyzeImage(dataUrl, 'Describe a este personaje en 1-2 frases para video AI: rasgos, edad aprox, vestimenta, postura.');
    } catch (err) { console.error(err); }
    const newChar = { 
      id: `char_${Date.now()}`, 
      name: file.name.split('.')[0], 
      role: '', 
      dataUrl, 
      analysis 
    };
    const next = [...characters, newChar];
    setCharacters(next);
    saveCharacters(profileId, next);
    e.target.value = '';
  };

  const handleLocImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    let analysis = '';
    try {
      analysis = await analyzeImage(dataUrl, 'Describe esta localización en 1-2 frases: tipo de espacio, época, atmósfera, iluminación natural.');
    } catch (err) { console.error(err); }
    const newLoc = { 
      id: `loc_${Date.now()}`, 
      name: file.name.split('.')[0], 
      dataUrl, 
      analysis 
    };
    const next = [...locations, newLoc];
    setLocations(next);
    saveLocations(profileId, next);
    e.target.value = '';
  };

  const removeChar = (id) => {
    const next = characters.filter(c => c.id !== id);
    setCharacters(next);
    saveCharacters(profileId, next);
  };

  const removeLoc = (id) => {
    const next = locations.filter(l => l.id !== id);
    setLocations(next);
    saveLocations(profileId, next);
  };

  // ============= GENERAR PROMPT =============
  const buildContext = () => {
    const ctx = [];
    const m = MODELS[model];
    const cb = CAMERA_BODIES.flatMap(g => g.items).find(c => c.id === globalConfig.cameraBody);
    const lt = LENS_TYPES.find(l => l.id === globalConfig.lensType);
    const fl = FOCAL_LENGTHS.find(f => f.id === globalConfig.focalLength);
    const ap = APERTURES.find(a => a.id === globalConfig.aperture);
    const fs = FILM_STOCKS.find(f => f.id === globalConfig.filmStock);
    const movs = (globalConfig.cameraMovement || []).map(id => CAMERA_MOVEMENTS.find(m => m.id === id)?.name).filter(Boolean);
    const lights = (globalConfig.lightingSetup || []).map(id => LIGHTING_SETUPS.find(l => l.id === id)?.name).filter(Boolean);
    const ton = LIGHTING_TONES.find(t => t.id === globalConfig.lightingTone);
    const moods = (globalConfig.visualMood || []).map(id => VISUAL_MOODS.find(v => v.id === id)?.name).filter(Boolean);

    ctx.push(`Model: ${m.name} (max ${m.maxDuration}s, format ${outputFormat})`);
    ctx.push(`Type: ${PROMPT_TYPES[promptType].label}`);
    ctx.push(`Duration: ${duration}s | Aspect: ${aspectRatio}`);
    if (cb) ctx.push(`Camera body: ${cb.name} (${cb.desc})`);
    if (lt) ctx.push(`Lens: ${lt.name}`);
    if (fl) ctx.push(`Focal: ${fl.name}`);
    if (ap) ctx.push(`Aperture: ${ap.name}`);
    if (fs) ctx.push(`Film stock: ${fs.name}`);
    if (movs.length) ctx.push(`Movements: ${movs.join(', ')}`);
    if (lights.length) ctx.push(`Lighting: ${lights.join(' + ')}`);
    if (ton) ctx.push(`Tone: ${ton.name}`);
    if (globalConfig.colorTemp) ctx.push(`Color temp: ${globalConfig.colorTemp}K`);
    if (globalConfig.lightingMood) ctx.push(`Light mood: ${globalConfig.lightingMood}`);
    if (moods.length) ctx.push(`Visual moods: ${moods.join(', ')}`);
    if (globalConfig.colorPalette) ctx.push(`Palette: ${globalConfig.colorPalette}`);
    if (globalConfig.moodReferenceText) ctx.push(`Style refs: ${globalConfig.moodReferenceText}`);
    
    if (shotMode === 'manual' && shots.length > 0) {
      ctx.push(`\nShots manuales:`);
      shots.forEach((s, i) => {
        ctx.push(`  Shot ${i+1} (${s.duration}s): ${s.action || '(sin acción)'} | ${s.cameraMovement || ''} | ${s.shotSize || ''}`);
      });
    } else {
      ctx.push(`Shot mode: AUTO (${numShots} shots distribuídos por IA)`);
    }

    if (characters.length > 0) {
      ctx.push(`\nPersonajes (identity lock):`);
      characters.forEach(c => ctx.push(`  - ${c.name}${c.role ? ` (${c.role})` : ''}: ${c.analysis}`));
    }
    if (locations.length > 0) {
      ctx.push(`\nLocalizaciones:`);
      locations.forEach(l => ctx.push(`  - ${l.name}: ${l.analysis}`));
    }
    if (dialogues.length > 0) {
      ctx.push(`\nDiálogos:`);
      dialogues.forEach(d => {
        const charName = d.characterName || characters.find(c => c.id === d.characterId)?.name || 'Personaje';
        ctx.push(`  - [${charName}${d.tone ? `, ${d.tone}` : ''}]: "${d.line}"`);
      });
    }
    if (extraDirections) ctx.push(`\nDirección extra: ${extraDirections}`);
    if (excludePrompt) ctx.push(`Excluir: ${excludePrompt}`);

    return ctx.join('\n');
  };

  const generatePrompt = async () => {
    if (!story.trim()) {
      setError('Necesitas escribir una historia o brief en Step 1');
      return;
    }
    setGenerating(true);
    setError('');
    setGeneratedPrompt('');

    const memContext = profileMemory?.preferences?.trim() || profileMemory?.successfulPatterns?.length
      ? `\n\n=== MEMORIA DEL USUARIO (perfil: ${profile.name}) ===\n${profileMemory.preferences || ''}\n${profileMemory.successfulPatterns?.length > 0 ? '\nPatrones exitosos previos:\n' + profileMemory.successfulPatterns.slice(-5).map(p => '- ' + p.comment).join('\n') : ''}\nUsa esta memoria como contexto para adaptar el estilo a las preferencias del usuario.\n`
      : '';

    const briefMode = storyMode === 'brief'
      ? '\nIMPORTANTE: El usuario ha escrito un BRIEF TÉCNICO (instrucciones de qué necesita), no una narrativa. Debes interpretar el brief y construir tú la escena cinematográfica que cumpla los objetivos descritos.\n'
      : '';

    const sys = `Eres PromptForge: un experto en escribir prompts cinematográficos para modelos de video AI. Tu trabajo es transformar una historia/brief + configuración técnica en un prompt profesional que el modelo entienda perfectamente.

REGLAS POR MODELO:
- Seedance 2.0: usa formato YAML con shots timestamped si es multishot. Incluye audio si es relevante.
- Kling 3.0: estructura en 5 capas (subject, action, scene, camera, atmosphere). Audio + lip-sync explícito.
- Veo 3.1: si format=json, devuelve un objeto JSON estructurado con scene, subject, camera, lighting, audio, etc.
- Sora 2: prosa natural, énfasis en física realista, audio sincronizado descrito.
- Runway Gen-4: enfocado en consistencia de personaje, control de cámara explícito.
- Hailuo 02: prompts simples y directos, evitar sobre-especificación.

Mantén identity lock para personajes (referenciar consistencia visual). Para diálogos, especifica voz/tono y lip-sync.${briefMode}${memContext}

Devuelve SOLO el prompt final en el formato pedido (${outputFormat}). Sin explicaciones, sin markdown alrededor, solo el prompt listo para copiar-pegar al modelo.`;

    const userMsg = `${storyMode === 'brief' ? 'BRIEF TÉCNICO' : 'HISTORIA'}:\n${story}\n\n=== CONFIGURACIÓN ===\n${buildContext()}\n\nGenera el prompt profesional ahora.`;

    try {
      const data = await callClaude({
        messages: [{ role: 'user', content: userMsg }],
        system: sys,
        max_tokens: 3500
      });
      const text = data.content?.[0]?.text || '';
      setGeneratedPrompt(text);

      // Guardar en historial del proyecto activo
      if (activeProjectId) {
        const promptEntry = {
          id: `pmt_${Date.now()}`,
          timestamp: Date.now(),
          model, modelName: MODELS[model].name,
          promptType, duration, aspectRatio, outputFormat,
          story, storyMode, dialogues,
          globalConfig, shots: shotMode === 'manual' ? shots : [],
          generatedPrompt: text,
          comment: '', favorite: false
        };
        const existing = await getProjectPrompts(profileId, activeProjectId);
        const next = [...existing, promptEntry];
        await saveProjectPrompts(profileId, activeProjectId, next);
      }
    } catch (err) {
      setError(err.message);
    }
    setGenerating(false);
  };

  // ============= LOAD FROM HISTORY =============
  const loadHistoryPrompt = (entry) => {
    setStory(entry.story || '');
    setStoryMode(entry.storyMode || 'narrative');
    setModel(entry.model || 'seedance-2');
    setPromptType(entry.promptType || 'basic');
    setDuration(entry.duration || 8);
    setAspectRatio(entry.aspectRatio || '16:9');
    setOutputFormat(entry.outputFormat || 'text');
    setGlobalConfig(entry.globalConfig || globalConfig);
    setDialogues(entry.dialogues || []);
    if (entry.shots?.length) {
      setShots(entry.shots);
      setNumShots(entry.shots.length);
      setShotMode('manual');
    }
    setGeneratedPrompt(entry.generatedPrompt || '');
    setShowHistory(false);
    setStep(7);
  };

  // ============= CREAR PROYECTO =============
  const createNewProject = async (name) => {
    const newProj = { id: `proj_${Date.now()}`, name: name.trim(), createdAt: Date.now() };
    const projs = await getProjects(profileId);
    const next = [...projs, newProj];
    await saveProjects(profileId, next);
    setActiveProjectId(newProj.id);
    setActiveProjectName(newProj.name);
    setShowProjectModal(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ============= RENDER =============
  if (!profileId) {
    return <ProfileSelector onSelect={setProfileId} />;
  }

  const m = MODELS[model];
  const t = PROMPT_TYPES[promptType];

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-mono">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none opacity-30" style={{
        backgroundImage: "radial-gradient(circle at 20% 50%, rgba(34, 211, 238, 0.1) 0%, transparent 50%)"
      }} />

      <div className="relative">
        {/* HEADER */}
        <header className="sticky top-0 z-30 bg-black/95 backdrop-blur-md border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-cyan-400 rotate-45" />
              <div>
                <h1 className="text-lg font-black tracking-tighter">PROMPT<span className="text-cyan-400">FORGE</span></h1>
                <p className="text-[8px] uppercase tracking-[0.3em] text-zinc-500">v2.0 · cinematic engineering</p>
              </div>
            </div>

            {/* Step indicator */}
            <div className="hidden md:flex items-center gap-1 text-[10px]">
              {[1,2,3,4,5,6,7].map(n => (
                <button
                  key={n}
                  onClick={() => setStep(n)}
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold transition ${
                    step === n ? 'bg-cyan-400 text-black' : step > n ? 'bg-cyan-950 text-cyan-400' : 'bg-zinc-900 text-zinc-600'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>

            {/* Profile + actions */}
            <div className="flex items-center gap-2">
              {activeProjectName && (
                <button 
                  onClick={() => setShowProjectModal(true)}
                  className="text-xs bg-zinc-900 hover:bg-zinc-800 px-3 py-1.5 rounded-md border border-zinc-700 flex items-center gap-1.5 max-w-[180px]"
                  title="Cambiar proyecto"
                >
                  <FolderOpen size={12} className="text-cyan-400 flex-shrink-0" />
                  <span className="truncate">{activeProjectName}</span>
                </button>
              )}
              {!activeProjectName && (
                <button 
                  onClick={() => setShowProjectModal(true)}
                  className="text-xs bg-cyan-950 hover:bg-cyan-900 border border-cyan-800 text-cyan-400 px-3 py-1.5 rounded-md flex items-center gap-1.5"
                >
                  <Plus size={12} /> Proyecto
                </button>
              )}

              <button 
                onClick={() => setShowHistory(true)}
                className="text-xs bg-zinc-900 hover:bg-zinc-800 px-3 py-1.5 rounded-md border border-zinc-700 flex items-center gap-1.5"
              >
                <History size={12} /> Historial
              </button>

              <button
                onClick={switchProfile}
                className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 px-2 py-1 rounded border border-zinc-700"
                title="Cambiar perfil"
              >
                <div 
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                  style={{ borderColor: profile.color, color: profile.color, border: '1px solid' }}
                >
                  {profile.icon}
                </div>
                <span className="text-[10px] text-zinc-400 hidden sm:inline">{profile.initials}</span>
              </button>
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <main className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: form steps */}
          <div className="lg:col-span-8 space-y-6">
            {/* STEP 1: STORY */}
            {step === 1 && (
              <section className="bg-zinc-950 border border-zinc-800 rounded-lg p-5">
                <SectionHeader num="1" title="Story / Brief" subtitle="Qué quieres contar" icon={Film} />
                <StorySection
                  story={story} setStory={setStory}
                  storyMode={storyMode} setStoryMode={setStoryMode}
                  dialogues={dialogues} setDialogues={setDialogues}
                  characters={characters}
                  recommendation={recommendation}
                  loadingRec={loadingRec}
                  onRequestRecommendation={requestRecommendation}
                  onApplyRecommendation={applyRecommendation}
                />
                <div className="flex justify-end mt-4">
                  <button onClick={() => setStep(2)} className="bg-cyan-400 hover:bg-cyan-300 text-black font-bold px-5 py-2 rounded-md flex items-center gap-1 text-sm">
                    Siguiente →
                  </button>
                </div>
              </section>
            )}

            {/* STEP 2: MODEL & TYPE */}
            {step === 2 && (
              <section className="bg-zinc-950 border border-zinc-800 rounded-lg p-5">
                <SectionHeader num="2" title="Modelo & Tipo" subtitle="Qué motor + qué tipo" icon={Settings2} />
                
                <div className="mb-5">
                  <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">Modelo de video</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {Object.entries(MODELS).map(([id, mm]) => (
                      <Card key={id} active={model === id} onClick={() => setModel(id)}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-sm">{mm.name}</span>
                          <span className="text-[9px] bg-zinc-800 px-1.5 py-0.5 rounded">{mm.vendor}</span>
                        </div>
                        <p className="text-[10px] text-zinc-500">{mm.desc}</p>
                        <div className="flex gap-1 mt-1.5">
                          <span className="text-[9px] bg-cyan-950 text-cyan-400 px-1.5 rounded">≤{mm.maxDuration}s</span>
                          {mm.audio && <span className="text-[9px] bg-cyan-950 text-cyan-400 px-1.5 rounded">Audio</span>}
                          <span className="text-[9px] bg-zinc-800 px-1.5 rounded">{mm.multiShot}-shot</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                <div className="mb-5">
                  <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">Tipo de prompt</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {Object.entries(PROMPT_TYPES).map(([id, p]) => (
                      <Card key={id} active={promptType === id} onClick={() => setPromptType(id)}>
                        <div className="font-bold text-sm">{p.label}</div>
                        <div className="text-[10px] text-zinc-500">{p.desc}</div>
                      </Card>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">Duración: {duration}s</label>
                    <input type="range" min="2" max={m.maxDuration} value={duration} onChange={(e) => setDuration(parseInt(e.target.value))} className="w-full" />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">Aspect ratio</label>
                    <div className="flex flex-wrap gap-1">
                      {['16:9', '9:16', '1:1', '21:9', '4:5'].map(a => (
                        <Pill key={a} active={aspectRatio === a} onClick={() => setAspectRatio(a)} small>{a}</Pill>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">Formato salida</label>
                    <div className="flex flex-wrap gap-1">
                      {m.formats.map(f => (
                        <Pill key={f} active={outputFormat === f} onClick={() => setOutputFormat(f)} small>{f.toUpperCase()}</Pill>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between mt-4">
                  <button onClick={() => setStep(1)} className="text-xs text-zinc-500 hover:text-white">← Atrás</button>
                  <button onClick={() => setStep(3)} className="bg-cyan-400 hover:bg-cyan-300 text-black font-bold px-5 py-2 rounded-md text-sm">Siguiente →</button>
                </div>
              </section>
            )}

            {/* STEP 3: CAMERA */}
            {step === 3 && (
              <section className="bg-zinc-950 border border-zinc-800 rounded-lg p-5">
                <SectionHeader num="3" title="Cámara" subtitle="Cuerpo, lente, focal, movimientos (75+)" icon={Camera} />
                <CameraSection cfg={globalConfig} setter={setGlobal} />
                <div className="flex justify-between mt-4">
                  <button onClick={() => setStep(2)} className="text-xs text-zinc-500 hover:text-white">← Atrás</button>
                  <button onClick={() => setStep(4)} className="bg-cyan-400 hover:bg-cyan-300 text-black font-bold px-5 py-2 rounded-md text-sm">Siguiente →</button>
                </div>
              </section>
            )}

            {/* STEP 4: LIGHTING */}
            {step === 4 && (
              <section className="bg-zinc-950 border border-zinc-800 rounded-lg p-5">
                <SectionHeader num="4" title="Iluminación" subtitle="Hasta 3 setups + tonalidad + temp" icon={Lightbulb} />
                <LightingSection cfg={globalConfig} setter={setGlobal} />
                <div className="flex justify-between mt-4">
                  <button onClick={() => setStep(3)} className="text-xs text-zinc-500 hover:text-white">← Atrás</button>
                  <button onClick={() => setStep(5)} className="bg-cyan-400 hover:bg-cyan-300 text-black font-bold px-5 py-2 rounded-md text-sm">Siguiente →</button>
                </div>
              </section>
            )}

            {/* STEP 5: MOOD + SHOTS */}
            {step === 5 && (
              <section className="bg-zinc-950 border border-zinc-800 rounded-lg p-5">
                <SectionHeader num="5" title="Mood & Shots" subtitle="Estilo visual + multi-shot" icon={Sparkles} />
                <MoodSection cfg={globalConfig} setter={setGlobal} />
                
                {/* Multi-shot config */}
                {t.multi && m.multiShot > 1 && (
                  <div className="mt-6 border-t border-zinc-800 pt-4">
                    <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block flex items-center gap-2">
                      <Layers size={14} /> Multi-shot
                    </label>
                    <div className="flex gap-2 mb-3">
                      <button 
                        onClick={() => setShotMode('auto')}
                        className={`flex-1 p-2 rounded text-xs font-bold ${shotMode === 'auto' ? 'bg-cyan-400 text-black' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'}`}
                      >
                        🤖 AUTO (IA decide)
                      </button>
                      <button 
                        onClick={() => setShotMode('manual')}
                        className={`flex-1 p-2 rounded text-xs font-bold ${shotMode === 'manual' ? 'bg-cyan-400 text-black' : 'bg-zinc-900 text-zinc-400 border border-zinc-800'}`}
                      >
                        🎬 MANUAL (configurar)
                      </button>
                    </div>

                    <div className="mb-3">
                      <label className="text-xs text-zinc-500 mb-1 block">Número de shots: {numShots}</label>
                      <input type="range" min="2" max={m.multiShot} value={numShots} onChange={(e) => setNumShots(parseInt(e.target.value))} className="w-full" />
                    </div>

                    {shotMode === 'manual' && (
                      <div className="space-y-2">
                        {shots.map((s, i) => (
                          <div key={i} className="bg-zinc-900 border border-zinc-800 rounded p-3">
                            <div className="text-[10px] uppercase tracking-wider text-cyan-400 font-bold mb-2">Shot {i+1} ({s.duration}s)</div>
                            <div className="grid md:grid-cols-2 gap-2">
                              <input
                                type="text" placeholder="Acción"
                                value={s.action}
                                onChange={(e) => setShots(shots.map((sh, idx) => idx === i ? { ...sh, action: e.target.value } : sh))}
                                className="bg-zinc-950 border border-zinc-800 rounded p-1.5 text-xs focus:outline-none focus:border-cyan-400"
                              />
                              <input
                                type="text" placeholder="Movimiento (dolly-in, etc)"
                                value={s.cameraMovement}
                                onChange={(e) => setShots(shots.map((sh, idx) => idx === i ? { ...sh, cameraMovement: e.target.value } : sh))}
                                className="bg-zinc-950 border border-zinc-800 rounded p-1.5 text-xs focus:outline-none focus:border-cyan-400"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex justify-between mt-4">
                  <button onClick={() => setStep(4)} className="text-xs text-zinc-500 hover:text-white">← Atrás</button>
                  <button onClick={() => setStep(6)} className="bg-cyan-400 hover:bg-cyan-300 text-black font-bold px-5 py-2 rounded-md text-sm">Siguiente →</button>
                </div>
              </section>
            )}

            {/* STEP 6: ASSETS */}
            {step === 6 && (
              <section className="bg-zinc-950 border border-zinc-800 rounded-lg p-5">
                <SectionHeader num="6" title="Personajes & Locaciones" subtitle="Sube imágenes para identity-lock" icon={Users} />
                
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold">👤 Personajes</label>
                    <label className="text-xs bg-cyan-950 hover:bg-cyan-900 border border-cyan-800 text-cyan-400 px-3 py-1.5 rounded-md flex items-center gap-1 cursor-pointer">
                      <Upload size={12} /> Subir imagen
                      <input type="file" accept="image/*" onChange={handleCharImage} className="hidden" />
                    </label>
                  </div>
                  
                  {characters.length === 0 ? (
                    <p className="text-[10px] text-zinc-600 text-center py-4 border-2 border-dashed border-zinc-800 rounded">
                      Sin personajes. Sube imágenes para que la IA mantenga consistencia visual.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {characters.map(c => (
                        <div key={c.id} className="bg-zinc-900 border border-zinc-800 rounded p-2 relative">
                          <button onClick={() => removeChar(c.id)} className="absolute top-1 right-1 bg-black/70 p-1 rounded hover:bg-red-900">
                            <Trash2 size={10} />
                          </button>
                          <img src={c.dataUrl} alt={c.name} className="w-full h-24 object-cover rounded mb-1" />
                          <input
                            type="text" value={c.name}
                            onChange={(e) => {
                              const next = characters.map(ch => ch.id === c.id ? { ...ch, name: e.target.value } : ch);
                              setCharacters(next); saveCharacters(profileId, next);
                            }}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded p-1 text-[10px] mb-1"
                          />
                          <input
                            type="text" placeholder="Rol/papel" value={c.role}
                            onChange={(e) => {
                              const next = characters.map(ch => ch.id === c.id ? { ...ch, role: e.target.value } : ch);
                              setCharacters(next); saveCharacters(profileId, next);
                            }}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded p-1 text-[10px]"
                          />
                          {c.analysis && <p className="text-[9px] text-zinc-500 mt-1 line-clamp-2 italic">{c.analysis}</p>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold">📍 Localizaciones</label>
                    <label className="text-xs bg-cyan-950 hover:bg-cyan-900 border border-cyan-800 text-cyan-400 px-3 py-1.5 rounded-md flex items-center gap-1 cursor-pointer">
                      <Upload size={12} /> Subir imagen
                      <input type="file" accept="image/*" onChange={handleLocImage} className="hidden" />
                    </label>
                  </div>
                  
                  {locations.length === 0 ? (
                    <p className="text-[10px] text-zinc-600 text-center py-4 border-2 border-dashed border-zinc-800 rounded">
                      Sin localizaciones.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {locations.map(l => (
                        <div key={l.id} className="bg-zinc-900 border border-zinc-800 rounded p-2 relative">
                          <button onClick={() => removeLoc(l.id)} className="absolute top-1 right-1 bg-black/70 p-1 rounded hover:bg-red-900">
                            <Trash2 size={10} />
                          </button>
                          <img src={l.dataUrl} alt={l.name} className="w-full h-24 object-cover rounded mb-1" />
                          <input
                            type="text" value={l.name}
                            onChange={(e) => {
                              const next = locations.map(ll => ll.id === l.id ? { ...ll, name: e.target.value } : ll);
                              setLocations(next); saveLocations(profileId, next);
                            }}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded p-1 text-[10px]"
                          />
                          {l.analysis && <p className="text-[9px] text-zinc-500 mt-1 line-clamp-2 italic">{l.analysis}</p>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex justify-between mt-6">
                  <button onClick={() => setStep(5)} className="text-xs text-zinc-500 hover:text-white">← Atrás</button>
                  <button onClick={() => setStep(7)} className="bg-cyan-400 hover:bg-cyan-300 text-black font-bold px-5 py-2 rounded-md text-sm">Siguiente →</button>
                </div>
              </section>
            )}

            {/* STEP 7: GENERATE */}
            {step === 7 && (
              <section className="bg-zinc-950 border border-zinc-800 rounded-lg p-5">
                <SectionHeader num="7" title="Generar" subtitle="Direcciones extra y output" icon={Code} />
                
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">Direcciones extra</label>
                    <textarea
                      value={extraDirections} onChange={(e) => setExtraDirections(e.target.value)}
                      placeholder="cualquier nota extra (ritmo, transiciones, énfasis)..."
                      className="w-full h-20 bg-zinc-950 border border-zinc-800 rounded p-2 text-xs focus:outline-none focus:border-cyan-400 resize-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2 block">Excluir (negative)</label>
                    <textarea
                      value={excludePrompt} onChange={(e) => setExcludePrompt(e.target.value)}
                      placeholder="qué NO quieres ver: distorsión, blur, etc..."
                      className="w-full h-20 bg-zinc-950 border border-zinc-800 rounded p-2 text-xs focus:outline-none focus:border-cyan-400 resize-none"
                    />
                  </div>
                </div>

                {!activeProjectId && (
                  <div className="bg-yellow-950/40 border border-yellow-700 rounded p-3 mb-4 text-xs">
                    ⚠️ Sin proyecto activo. El prompt no se guardará en historial. <button className="text-cyan-400 underline" onClick={() => setShowProjectModal(true)}>Crear proyecto</button>
                  </div>
                )}

                <button
                  onClick={generatePrompt} disabled={generating || !story.trim()}
                  className="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold py-3 rounded-md flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {generating ? <RefreshCw size={16} className="animate-spin" /> : <Sparkles size={16} />}
                  {generating ? 'GENERANDO...' : 'GENERAR PROMPT'}
                </button>

                {error && (
                  <div className="mt-3 bg-red-950/50 border border-red-800 text-red-300 p-3 rounded text-xs">
                    ❌ {error}
                  </div>
                )}

                <div className="flex justify-start mt-4">
                  <button onClick={() => setStep(6)} className="text-xs text-zinc-500 hover:text-white">← Atrás</button>
                </div>
              </section>
            )}
          </div>

          {/* RIGHT: live preview / output */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-20 lg:self-start">
            {generatedPrompt ? (
              <div className="bg-zinc-950 border border-cyan-800 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs uppercase tracking-widest text-cyan-400 font-bold flex items-center gap-1">
                    <Sparkles size={12} /> Prompt generado
                  </h3>
                  <button
                    onClick={copyToClipboard}
                    className="text-xs bg-cyan-950 hover:bg-cyan-900 border border-cyan-800 px-2 py-1 rounded flex items-center gap-1"
                  >
                    {copied ? <><Check size={10} /> Copiado</> : <><Copy size={10} /> Copiar</>}
                  </button>
                </div>
                <pre className="text-[10px] text-zinc-300 whitespace-pre-wrap break-words bg-black p-3 rounded max-h-96 overflow-auto leading-relaxed">{generatedPrompt}</pre>
              </div>
            ) : (
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4">
                <h3 className="text-xs uppercase tracking-widest text-zinc-500 font-bold mb-3">Resumen actual</h3>
                <div className="space-y-1.5 text-[10px] text-zinc-400">
                  <div><span className="text-zinc-500">Modelo:</span> <span className="text-cyan-400">{m.name}</span></div>
                  <div><span className="text-zinc-500">Tipo:</span> {t.label}</div>
                  <div><span className="text-zinc-500">Duración:</span> {duration}s · {aspectRatio}</div>
                  <div><span className="text-zinc-500">Mood:</span> {(globalConfig.visualMood || []).length} sel</div>
                  <div><span className="text-zinc-500">Movs:</span> {(globalConfig.cameraMovement || []).length} sel</div>
                  <div><span className="text-zinc-500">Lights:</span> {(globalConfig.lightingSetup || []).length}/3 sel</div>
                  <div><span className="text-zinc-500">Personajes:</span> {characters.length}</div>
                  <div><span className="text-zinc-500">Diálogos:</span> {dialogues.length}</div>
                </div>
              </div>
            )}
          </aside>
        </main>
      </div>

      {/* MODAL PROYECTO */}
      {showProjectModal && (
        <ProjectModal
          profileId={profileId}
          activeId={activeProjectId}
          onSelect={(id, name) => { setActiveProjectId(id); setActiveProjectName(name); setShowProjectModal(false); }}
          onCreate={createNewProject}
          onClose={() => setShowProjectModal(false)}
        />
      )}

      {/* PANEL HISTORIAL */}
      {showHistory && (
        <HistoryPanel
          profileId={profileId}
          onLoadPrompt={loadHistoryPrompt}
          onClose={() => setShowHistory(false)}
        />
      )}
    </div>
  );
}

// ============= ProjectModal =============
function ProjectModal({ profileId, activeId, onSelect, onCreate, onClose }) {
  const [projects, setProjects] = useState([]);
  const [newName, setNewName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects(profileId).then(p => { setProjects(p); setLoading(false); });
  }, [profileId]);

  return (
    <div className="fixed inset-0 z-40 bg-black/90 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-zinc-950 border border-zinc-800 rounded-lg max-w-md w-full p-5" onClick={e => e.stopPropagation()}>
        <h3 className="text-base font-bold mb-3 flex items-center gap-2"><FolderOpen size={16} className="text-cyan-400" /> Proyecto activo</h3>
        
        {loading ? <p className="text-xs text-zinc-500">Cargando...</p> : (
          <>
            <p className="text-xs text-zinc-400 mb-3">Cada prompt generado se guarda en el proyecto activo. Selecciona uno o crea uno nuevo.</p>

            {projects.length > 0 && (
              <div className="space-y-1 mb-4 max-h-48 overflow-auto">
                {projects.map(p => (
                  <button
                    key={p.id}
                    onClick={() => onSelect(p.id, p.name)}
                    className={`w-full text-left p-2 rounded flex items-center gap-2 text-xs ${activeId === p.id ? 'bg-cyan-950 border border-cyan-800 text-cyan-400' : 'hover:bg-zinc-900'}`}
                  >
                    <FolderOpen size={12} />
                    <span className="flex-1 truncate">{p.name}</span>
                    {activeId === p.id && <Check size={12} />}
                  </button>
                ))}
              </div>
            )}

            <div className="border-t border-zinc-800 pt-3">
              <label className="text-[10px] uppercase tracking-wider text-cyan-400 font-bold mb-1 block">Crear nuevo</label>
              <div className="flex gap-2">
                <input
                  type="text" value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && newName.trim() && onCreate(newName)}
                  placeholder="Nombre del proyecto"
                  className="flex-1 bg-zinc-900 border border-zinc-800 rounded p-2 text-xs focus:outline-none focus:border-cyan-400"
                />
                <button
                  onClick={() => newName.trim() && onCreate(newName)}
                  disabled={!newName.trim()}
                  className="bg-cyan-400 hover:bg-cyan-300 text-black px-3 py-1 rounded text-xs font-bold disabled:opacity-50"
                >
                  Crear
                </button>
              </div>
            </div>

            <button onClick={onClose} className="mt-4 text-xs text-zinc-500 hover:text-white w-full text-center">Cerrar</button>
          </>
        )}
      </div>
    </div>
  );
}
