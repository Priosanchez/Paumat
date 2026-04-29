// Cliente para llamadas a Claude y al storage (Vercel KV)

export async function callClaude({ messages, system, max_tokens = 3000 }) {
  const response = await fetch('/api/claude', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, system, max_tokens }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Error llamando a Claude');
  return data;
}

export async function analyzeImage(imageDataUrl, prompt) {
  const base64Data = imageDataUrl.split(',')[1];
  const mediaType = imageDataUrl.split(';')[0].split(':')[1];

  const data = await callClaude({
    messages: [{
      role: 'user',
      content: [
        { type: 'image', source: { type: 'base64', media_type: mediaType, data: base64Data } },
        { type: 'text', text: prompt }
      ]
    }],
    max_tokens: 1000,
  });
  return data.content?.[0]?.text || '';
}

// ============= STORAGE (Vercel KV) =============
async function storageCall(action, params = {}) {
  const response = await fetch('/api/storage', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, ...params }),
  });
  const data = await response.json();
  if (!response.ok) {
    if (data.error?.includes('KV no está configurado')) {
      // Fallback: usa localStorage si KV no está disponible
      throw new Error('KV_NOT_CONFIGURED');
    }
    throw new Error(data.error || 'Error de storage');
  }
  return data;
}

// Wrapper con fallback a localStorage si KV no está disponible
async function getOrLocal(key) {
  try {
    const r = await storageCall('get', { key });
    return r.value;
  } catch (err) {
    if (err.message === 'KV_NOT_CONFIGURED') {
      const local = localStorage.getItem(`pf:${key}`);
      return local ? JSON.parse(local) : null;
    }
    throw err;
  }
}

async function setOrLocal(key, value) {
  try {
    await storageCall('set', { key, value });
  } catch (err) {
    if (err.message === 'KV_NOT_CONFIGURED') {
      localStorage.setItem(`pf:${key}`, JSON.stringify(value));
    } else throw err;
  }
}

async function deleteOrLocal(key) {
  try {
    await storageCall('delete', { key });
  } catch (err) {
    if (err.message === 'KV_NOT_CONFIGURED') {
      localStorage.removeItem(`pf:${key}`);
    } else throw err;
  }
}

// ============= API DE ALTO NIVEL POR PERFIL =============

// PROYECTOS (carpetas)
export async function getProjects(profileId) {
  const data = await getOrLocal(`profile:${profileId}:projects`);
  return data || [];
}

export async function saveProjects(profileId, projects) {
  await setOrLocal(`profile:${profileId}:projects`, projects);
}

// PROMPTS dentro de un proyecto
export async function getProjectPrompts(profileId, projectId) {
  const data = await getOrLocal(`profile:${profileId}:project:${projectId}:prompts`);
  return data || [];
}

export async function saveProjectPrompts(profileId, projectId, prompts) {
  await setOrLocal(`profile:${profileId}:project:${projectId}:prompts`, prompts);
}

// MEMORIA del perfil (lo que aprende de las preferencias)
export async function getProfileMemory(profileId) {
  const data = await getOrLocal(`profile:${profileId}:memory`);
  return data || { 
    preferences: '',     // texto que se acumula
    favoriteCameras: [],
    favoriteMoods: [],
    favoriteMovements: [],
    successfulPatterns: [], // patrones que han funcionado bien
    notesCount: 0
  };
}

export async function saveProfileMemory(profileId, memory) {
  await setOrLocal(`profile:${profileId}:memory`, memory);
}

// PERSONAJES y LOCALIZACIONES guardados (reutilizables)
export async function getCharacters(profileId) {
  const data = await getOrLocal(`profile:${profileId}:characters`);
  return data || [];
}

export async function saveCharacters(profileId, chars) {
  await setOrLocal(`profile:${profileId}:characters`, chars);
}

export async function getLocations(profileId) {
  const data = await getOrLocal(`profile:${profileId}:locations`);
  return data || [];
}

export async function saveLocations(profileId, locs) {
  await setOrLocal(`profile:${profileId}:locations`, locs);
}
