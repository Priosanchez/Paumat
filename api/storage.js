// API Storage - usa Vercel KV (Redis) para persistir perfiles, proyectos, historial.
// Estructura de keys:
//   profile:{profileId}:projects → JSON array de proyectos
//   profile:{profileId}:project:{projectId}:prompts → JSON array de prompts
//   profile:{profileId}:memory → JSON con el "aprendizaje" del perfil
//   profile:{profileId}:characters → JSON array de personajes guardados
//   profile:{profileId}:locations → JSON array de localizaciones guardadas

let kv;

async function getKV() {
  if (kv) return kv;
  try {
    const mod = await import('@vercel/kv');
    kv = mod.kv;
    return kv;
  } catch (err) {
    return null;
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const kvStore = await getKV();
  if (!kvStore) {
    return res.status(500).json({ 
      error: 'Vercel KV no está configurado. Necesitas crear una KV database en Vercel y conectarla al proyecto.' 
    });
  }

  try {
    const { action, key, value, prefix } = req.method === 'GET' ? req.query : req.body;

    if (action === 'get') {
      const data = await kvStore.get(key);
      return res.status(200).json({ value: data });
    }

    if (action === 'set') {
      await kvStore.set(key, value);
      return res.status(200).json({ ok: true });
    }

    if (action === 'delete') {
      await kvStore.del(key);
      return res.status(200).json({ ok: true });
    }

    if (action === 'list') {
      // Buscar todas las keys con cierto prefijo
      const keys = await kvStore.keys(`${prefix}*`);
      const values = await Promise.all(keys.map(k => kvStore.get(k)));
      const result = keys.map((k, i) => ({ key: k, value: values[i] }));
      return res.status(200).json({ items: result });
    }

    return res.status(400).json({ error: 'Acción no válida' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
