// ============= BASES DE DATOS v2 =============
// Imágenes de referencia: usamos Unsplash Source API (libre, por keyword)

export const MODELS = {
  "seedance-2": { name: "Seedance 2.0", vendor: "ByteDance", maxDuration: 15, formats: ["text", "yaml", "structured"], multiShot: 6, audio: true, desc: "Multishot timestamped, audio nativo, hasta 15s" },
  "kling-3": { name: "Kling 3.0", vendor: "Kuaishou", maxDuration: 15, formats: ["text", "structured"], multiShot: 6, audio: true, desc: "5-layer formula, audio + lip-sync, 15s" },
  "veo-3": { name: "Veo 3.1", vendor: "Google", maxDuration: 10, formats: ["json", "yaml", "text"], multiShot: 4, audio: true, desc: "JSON profesional, audio nativo" },
  "sora-2": { name: "Sora 2", vendor: "OpenAI", maxDuration: 15, formats: ["text", "json"], multiShot: 4, audio: true, desc: "Realismo físico, audio sincronizado" },
  "runway-4": { name: "Runway Gen-4", vendor: "Runway", maxDuration: 10, formats: ["text", "structured"], multiShot: 3, audio: false, desc: "Character consistency, control de cámara" },
  "hailuo-2": { name: "Hailuo 02", vendor: "MiniMax", maxDuration: 10, formats: ["text"], multiShot: 1, audio: false, desc: "Movimiento físico, prompts simples" }
};

export const PROMPT_TYPES = {
  "basic": { label: "Básico (single shot)", desc: "Una sola toma continua", multi: false },
  "multishot": { label: "Multi-shot (storyboard)", desc: "Múltiples tomas con timestamps", multi: true },
  "transformation": { label: "Transformación", desc: "Arco: calma → cambio → desenlace", multi: true },
  "pov": { label: "POV (primera persona)", desc: "Cámara fija como punto de vista", multi: false },
  "dialogue": { label: "Escena con diálogo", desc: "Diálogo + audio sincronizado", multi: true },
  "product-ad": { label: "Anuncio / Producto", desc: "Producto hero, dolly-in, cinemático", multi: true },
  "action": { label: "Acción cinemática", desc: "Hollywood multi-cut, choreographed", multi: true },
  "music-video": { label: "Music video", desc: "Sincronizado al ritmo, estilizado", multi: true },
  "documentary": { label: "Documental", desc: "Observacional, handheld, real", multi: true },
  "experimental": { label: "Experimental / Arte", desc: "Abstracto, no lineal, conceptual", multi: true }
};

export const CAMERA_BODIES = [
  { group: "🎬 CINE PROFESIONAL", items: [
    { id: "arri-alexa-35", name: "ARRI ALEXA 35", desc: "Industria estándar, color premium" },
    { id: "arri-alexa-65", name: "ARRI ALEXA 65", desc: "Large format IMAX (Dune)" },
    { id: "arri-alexa-mini-lf", name: "ARRI ALEXA Mini LF", desc: "LF compacto, orgánico" },
    { id: "red-monstro", name: "RED V-Raptor 8K VV", desc: "8K VistaVision, contraste" },
    { id: "red-komodo", name: "RED Komodo-X", desc: "Compact, global shutter" },
    { id: "sony-venice-2", name: "Sony Venice 2 8.6K", desc: "Full-frame, dual ISO" },
    { id: "panavision-dxl2", name: "Panavision DXL2", desc: "Anamórfico hollywood" },
    { id: "blackmagic-ursa", name: "Blackmagic URSA Cine 12K", desc: "RAW indie cinema" }
  ]},
  { group: "📷 FILM ANALÓGICO", items: [
    { id: "arriflex-35", name: "Arriflex 35mm BL", desc: "35mm clásico Scorsese" },
    { id: "arriflex-16sr", name: "Arriflex 16SR", desc: "16mm grain documental" },
    { id: "imax-65mm", name: "IMAX 65mm", desc: "Resolución máxima Nolan" },
    { id: "super-8", name: "Super 8mm", desc: "Vintage 70s nostalgia" },
    { id: "8mm", name: "8mm Bolex", desc: "Home movie 60s" },
    { id: "vhs-camcorder", name: "VHS Camcorder", desc: "Found footage 80s/90s" },
    { id: "hi8", name: "Hi8 / Video8", desc: "Tape texture 90s" },
    { id: "betacam", name: "Betacam SP", desc: "Broadcast 80s news" }
  ]},
  { group: "📱 MOBILE / CONSUMER", items: [
    { id: "iphone-16", name: "iPhone 16 Pro", desc: "ProRes vertical actual" },
    { id: "iphone-vintage", name: "iPhone 4/5", desc: "Look 2010s redes" },
    { id: "android-flagship", name: "Samsung Galaxy", desc: "Mobile sharp redes" },
    { id: "gopro", name: "GoPro Hero 12", desc: "Ultra-wide POV action" },
    { id: "dji-osmo", name: "DJI Osmo Pocket 3", desc: "Gimbal vlog" },
    { id: "drone-mavic", name: "DJI Mavic 3 Cine", desc: "Aerial drone" }
  ]},
  { group: "📸 STILL / DSLR", items: [
    { id: "canon-c500", name: "Canon C500 Mark II", desc: "Documental indie" },
    { id: "sony-fx3", name: "Sony FX3 / FX6", desc: "Compact cine hybrid" },
    { id: "lumix-gh7", name: "Panasonic GH7", desc: "Single-shooter doc" },
    { id: "polaroid", name: "Polaroid SX-70", desc: "Instant film square" }
  ]},
  { group: "🎥 SECURITY / OTHER", items: [
    { id: "cctv", name: "CCTV / Security", desc: "Low-fi timestamp" },
    { id: "webcam", name: "Webcam 480p", desc: "Lo-fi internet" },
    { id: "thermal", name: "Thermal Camera", desc: "Infrarrojo heat" },
    { id: "night-vision", name: "Night Vision", desc: "Verde military" },
    { id: "fisheye", name: "Fisheye Action", desc: "180º distorsión" },
    { id: "endoscope", name: "Endoscope / Borescope", desc: "Tubo macro POV" },
    { id: "underwater-rig", name: "Underwater Rig", desc: "Housing acuático" }
  ]}
];

export const LENS_TYPES = [
  { id: "spherical", name: "Spherical Prime", desc: "Estándar sharp neutro" },
  { id: "anamorphic", name: "Anamorphic", desc: "2.39:1, oval bokeh, flares" },
  { id: "vintage-anamorphic", name: "Vintage Anamorphic Lomo", desc: "Round-front character" },
  { id: "macro", name: "Macro", desc: "Detalle extremo productos" },
  { id: "tilt-shift", name: "Tilt-Shift", desc: "Miniature effect" },
  { id: "vintage-prime", name: "Vintage Primes (Baltars, Cooke S2)", desc: "Soft dreamy 60-70s" },
  { id: "leica-r", name: "Leica R Primes", desc: "Soft sharpness vintage" },
  { id: "zeiss-supreme", name: "Zeiss Supreme Primes", desc: "Modern full-frame neutral" },
  { id: "cooke-s4", name: "Cooke S4/i", desc: "Cooke look skin tones" },
  { id: "angenieux-zoom", name: "Angenieux Optimo", desc: "Zoom indie standard" },
  { id: "petzval", name: "Petzval (swirly)", desc: "Bokeh giratorio" },
  { id: "lensbaby", name: "Lensbaby", desc: "Selective focus tilt" },
  { id: "fisheye-lens", name: "Fisheye 8mm", desc: "180º distorsión" },
  { id: "probe-lens", name: "Probe Lens (Laowa)", desc: "Tubo extremo macro POV" },
  { id: "snorricam", name: "Snorricam-mounted", desc: "Body-mounted hacia sujeto" }
];

export const FOCAL_LENGTHS = [
  { id: "8mm", name: "8mm Fisheye", desc: "180º" },
  { id: "14mm", name: "14mm Ultra-wide", desc: "Paisajes dramático" },
  { id: "18mm", name: "18mm Wide", desc: "Espacios" },
  { id: "24mm", name: "24mm", desc: "Wide natural doc" },
  { id: "28mm", name: "28mm", desc: "Reportaje street" },
  { id: "35mm", name: "35mm", desc: "Standard cinematic" },
  { id: "50mm", name: "50mm Normal", desc: "Visión humana" },
  { id: "85mm", name: "85mm Portrait", desc: "Retrato bokeh" },
  { id: "100mm", name: "100mm", desc: "Macro retrato medio" },
  { id: "135mm", name: "135mm", desc: "Compresión retrato" },
  { id: "200mm", name: "200mm Tele", desc: "Compresión fuerte" },
  { id: "400mm", name: "400mm Super-tele", desc: "Wildlife comprimido" }
];

export const APERTURES = [
  { id: "f1.2", name: "f/1.2", desc: "Bokeh extremo" },
  { id: "f1.4", name: "f/1.4", desc: "Cine standard" },
  { id: "f2", name: "f/2", desc: "Shallow DoF" },
  { id: "f2.8", name: "f/2.8", desc: "Cine balanced" },
  { id: "f4", name: "f/4", desc: "Ambiente visible" },
  { id: "f5.6", name: "f/5.6", desc: "Documental" },
  { id: "f8", name: "f/8", desc: "Sharp todo" },
  { id: "f11", name: "f/11", desc: "Paisaje sharp" },
  { id: "f16", name: "f/16", desc: "Hyperfocal" },
  { id: "f22", name: "f/22", desc: "Star bursts" }
];

export const FILM_STOCKS = [
  { id: "kodak-500t", name: "Kodak Vision3 500T", desc: "Tungsten low-light" },
  { id: "kodak-250d", name: "Kodak Vision3 250D", desc: "Daylight cinema" },
  { id: "kodak-portra", name: "Kodak Portra 400", desc: "Skin tones cálidos" },
  { id: "kodak-ektar", name: "Kodak Ektar 100", desc: "Saturado paisaje" },
  { id: "fuji-superia", name: "Fuji Superia", desc: "Verdes y azules" },
  { id: "cinestill-800t", name: "CineStill 800T", desc: "Halation roja neón" },
  { id: "ilford-hp5", name: "Ilford HP5 B&W", desc: "B&N grain clásico" },
  { id: "kodak-trix", name: "Kodak Tri-X B&W", desc: "B&N alto contraste" },
  { id: "polaroid-600", name: "Polaroid 600", desc: "Pastel washed" },
  { id: "expired", name: "Expired film", desc: "Color shifts, light leaks" }
];

// ============= MOVIMIENTOS DE CÁMARA EXPANDIDOS (75+) =============
export const CAMERA_MOVEMENTS = [
  // BÁSICOS
  { id: "static", name: "Static / Locked-off", desc: "Cámara fija sin movimiento", group: "Básicos" },
  { id: "handheld", name: "Handheld", desc: "Documental nervioso", group: "Básicos" },
  { id: "steadicam", name: "Steadicam", desc: "Suave fluido pro", group: "Básicos" },
  { id: "shoulder-mount", name: "Shoulder mount", desc: "Subjetivo medio-handheld", group: "Básicos" },
  { id: "gimbal", name: "Gimbal stabilized", desc: "DJI Ronin, ultra suave", group: "Básicos" },
  { id: "tripod-static", name: "Tripod static", desc: "Composición fija deliberada", group: "Básicos" },
  // DOLLY / TRACK
  { id: "dolly-in", name: "Dolly-in (push)", desc: "Empuja hacia sujeto, intimidad", group: "Dolly / Track" },
  { id: "dolly-out", name: "Dolly-out (pull)", desc: "Aleja, revelación", group: "Dolly / Track" },
  { id: "tracking", name: "Tracking shot", desc: "Sigue lateral al sujeto", group: "Dolly / Track" },
  { id: "tracking-reverse", name: "Reverse tracking", desc: "Sigue marcha atrás", group: "Dolly / Track" },
  { id: "parallel-track", name: "Parallel track", desc: "Carrera paralela velocidad", group: "Dolly / Track" },
  { id: "push-pull", name: "Push-pull combo", desc: "Empuja luego aleja en mismo plano", group: "Dolly / Track" },
  { id: "dolly-zoom", name: "Dolly zoom (Vertigo)", desc: "Hitchcock, dolly+zoom contrarios", group: "Dolly / Track" },
  { id: "reverse-vertigo", name: "Reverse Vertigo", desc: "Dolly out + zoom in, claustrofóbico", group: "Dolly / Track" },
  { id: "double-dolly-zoom", name: "Double Vertigo", desc: "Dos sujetos efecto inverso simultáneo", group: "Dolly / Track" },
  // ROTACIÓN
  { id: "pan", name: "Pan (horizontal)", desc: "Rotación sobre eje vertical", group: "Rotación" },
  { id: "tilt", name: "Tilt (vertical)", desc: "Rotación sobre eje horizontal", group: "Rotación" },
  { id: "tilt-up", name: "Tilt up reveal", desc: "Reveal vertical desde abajo", group: "Rotación" },
  { id: "tilt-down", name: "Tilt down", desc: "De arriba abajo, descubre", group: "Rotación" },
  { id: "whip-pan", name: "Whip pan", desc: "Pan ultra-rápido, transición", group: "Rotación" },
  { id: "whip-tilt", name: "Whip tilt", desc: "Tilt ultra-rápido", group: "Rotación" },
  { id: "roll", name: "Camera roll", desc: "Rotación sobre eje óptico", group: "Rotación" },
  { id: "barrel-roll", name: "Barrel roll", desc: "Rotación 360º sobre eje óptico", group: "Rotación" },
  { id: "spin", name: "Spin / Pirouette", desc: "Rotación rápida desorientadora", group: "Rotación" },
  // ORBIT / ARC
  { id: "orbit", name: "Orbit / 360", desc: "Rota alrededor del sujeto", group: "Orbit / Arc" },
  { id: "half-orbit", name: "Half orbit (180°)", desc: "Media vuelta, revelación lateral", group: "Orbit / Arc" },
  { id: "arc-shot", name: "Arc shot", desc: "Curva no completa alrededor", group: "Orbit / Arc" },
  { id: "spiral-orbit", name: "Spiral orbit", desc: "Orbit + ascenso/descenso", group: "Orbit / Arc" },
  { id: "contra-rotation", name: "Contra-rotation", desc: "Cámara y sujeto giran opuestos", group: "Orbit / Arc" },
  // CRANE / VERTICAL
  { id: "crane-up", name: "Crane up", desc: "Sube vertical, revelación", group: "Crane / Vertical" },
  { id: "crane-down", name: "Crane down", desc: "Baja, intimidad creciente", group: "Crane / Vertical" },
  { id: "jib", name: "Jib swing", desc: "Brazo articulado fluido", group: "Crane / Vertical" },
  { id: "vertical-rise", name: "Vertical rise reveal", desc: "Sube descubriendo escala", group: "Crane / Vertical" },
  { id: "boom-shot", name: "Boom shot", desc: "Movimiento vertical brazo", group: "Crane / Vertical" },
  { id: "elevator-shot", name: "Elevator shot", desc: "Vertical lineal", group: "Crane / Vertical" },
  // DRONE / AERIAL
  { id: "drone", name: "Drone / Aerial", desc: "Aéreo paisaje épico", group: "Drone / Aerial" },
  { id: "fpv-drone", name: "FPV Drone", desc: "First-person volátil rápido", group: "Drone / Aerial" },
  { id: "drone-orbit", name: "Drone orbit", desc: "Aéreo circular sobre sujeto", group: "Drone / Aerial" },
  { id: "dronie", name: "Dronie reveal", desc: "Drone se aleja revelando", group: "Drone / Aerial" },
  { id: "drone-flythrough", name: "Drone fly-through", desc: "Atraviesa interiores parallax", group: "Drone / Aerial" },
  { id: "drone-vertical-reveal", name: "Drone vertical reveal", desc: "Sube revelando escala", group: "Drone / Aerial" },
  { id: "drone-chase", name: "Drone chase", desc: "Persecución alta velocidad", group: "Drone / Aerial" },
  { id: "drone-pull-back", name: "Drone pull-back epic", desc: "Aleja revelando paisaje", group: "Drone / Aerial" },
  // ZOOM
  { id: "zoom-in", name: "Zoom in", desc: "Acercamiento óptico", group: "Zoom" },
  { id: "zoom-out", name: "Zoom out", desc: "Alejamiento óptico", group: "Zoom" },
  { id: "crash-zoom", name: "Crash zoom", desc: "Zoom violento dramático", group: "Zoom" },
  { id: "snap-zoom", name: "Snap zoom", desc: "Zoom instantáneo, Tarantino", group: "Zoom" },
  { id: "slow-zoom", name: "Slow zoom", desc: "Lentísimo, tensión", group: "Zoom" },
  { id: "zoom-pan", name: "Zoom + pan combo", desc: "Zoom mientras paneas", group: "Zoom" },
  // ÁNGULOS
  { id: "low-angle", name: "Low angle", desc: "Contrapicado, poder", group: "Ángulos" },
  { id: "high-angle", name: "High angle", desc: "Picado, vulnerable", group: "Ángulos" },
  { id: "birds-eye", name: "Bird's eye view", desc: "Cenital absoluto", group: "Ángulos" },
  { id: "worms-eye", name: "Worm's eye", desc: "Mirando arriba extremo", group: "Ángulos" },
  { id: "dutch-angle", name: "Dutch angle", desc: "Inclinado, desestabiliza", group: "Ángulos" },
  { id: "over-shoulder", name: "Over-the-shoulder", desc: "OTS, diálogo clásico", group: "Ángulos" },
  { id: "pov", name: "POV (1st person)", desc: "Subjetivo total", group: "Ángulos" },
  { id: "reverse-pov", name: "Reverse POV", desc: "Mira al sujeto de su POV", group: "Ángulos" },
  // RITMO / TIEMPO
  { id: "slow-motion", name: "Slow motion (96-240fps)", desc: "Cámara lenta dramática", group: "Ritmo / Tiempo" },
  { id: "ultra-slowmo", name: "Ultra slow-mo (1000fps)", desc: "Phantom, balas y agua", group: "Ritmo / Tiempo" },
  { id: "ramping", name: "Speed ramp", desc: "Acelera/desacelera dentro plano", group: "Ritmo / Tiempo" },
  { id: "time-ramp", name: "Time ramp", desc: "Real-time → slow-mo transición", group: "Ritmo / Tiempo" },
  { id: "hyperlapse", name: "Hyperlapse", desc: "Time-lapse en movimiento", group: "Ritmo / Tiempo" },
  { id: "timelapse", name: "Timelapse", desc: "Aceleración temporal", group: "Ritmo / Tiempo" },
  { id: "stutter", name: "Stutter / Strobing", desc: "Frames intermitentes glitch", group: "Ritmo / Tiempo" },
  { id: "freeze-frame", name: "Freeze frame", desc: "Cuadro congelado dramático", group: "Ritmo / Tiempo" },
  { id: "bullet-time", name: "Bullet time (Matrix)", desc: "360° cuadro congelado", group: "Ritmo / Tiempo" },
  { id: "time-slice", name: "Time slice", desc: "Múltiples cámaras secuenciales", group: "Ritmo / Tiempo" },
  // CONTINUIDAD
  { id: "oner", name: "Oner / Long take", desc: "Toma única continua extensa", group: "Continuidad" },
  { id: "single-take", name: "Single take", desc: "Sin cortes aparentes", group: "Continuidad" },
  { id: "walk-and-talk", name: "Walk-and-talk", desc: "Sigue conversación caminando", group: "Continuidad" },
  { id: "hallway-track", name: "Hallway tracking", desc: "Pasillo largo travelling", group: "Continuidad" },
  // ESPECIALES
  { id: "snorricam-shot", name: "Snorricam (body-mounted)", desc: "Cámara fijada al cuerpo", group: "Especiales" },
  { id: "matrix-shot", name: "Matrix bullet-array", desc: "Array de cámaras congelando", group: "Especiales" },
  { id: "mirror-shot", name: "Mirror reflection", desc: "A través de espejo", group: "Especiales" },
  { id: "through-glass", name: "Through glass / Window", desc: "Atraviesa cristal", group: "Especiales" },
  { id: "crash-through", name: "Crash through", desc: "Rompe pared/ventana", group: "Especiales" },
  { id: "match-cut", name: "Match cut implied", desc: "Transición visual entre planos", group: "Especiales" },
  { id: "smash-cut", name: "Smash cut implied", desc: "Corte abrupto contrastante", group: "Especiales" },
  { id: "split-screen", name: "Split-screen / Diptych", desc: "Pantalla dividida", group: "Especiales" },
  { id: "pendulum", name: "Pendulum swing", desc: "Vaivén lateral", group: "Especiales" },
  { id: "shake", name: "Shake / Earthquake", desc: "Vibración intensa impacto", group: "Especiales" },
  { id: "impact-zoom", name: "Impact zoom", desc: "Zoom + shake en impacto", group: "Especiales" },
  { id: "hyperreal-parallax", name: "Hyperreal parallax", desc: "3D photo parallax extremo", group: "Especiales" },
  { id: "rolling-shutter", name: "Rolling shutter effect", desc: "Distorsión jello", group: "Especiales" }
];

// ============= ILUMINACIÓN EXPANDIDA (50+) con keywords para refs visuales =============
export const LIGHTING_SETUPS = [
  // CLÁSICOS RETRATO
  { id: "three-point", name: "Three-point (key+fill+rim)", desc: "Clásico estudio balanceado", group: "Clásicos retrato", refKeyword: "three point lighting portrait studio" },
  { id: "rembrandt", name: "Rembrandt", desc: "Triángulo en mejilla, dramático", group: "Clásicos retrato", refKeyword: "rembrandt lighting portrait dark" },
  { id: "split", name: "Split lighting", desc: "Mitad cara iluminada, noir", group: "Clásicos retrato", refKeyword: "split lighting portrait moody" },
  { id: "butterfly", name: "Butterfly / Paramount", desc: "Glamour, sombra mariposa", group: "Clásicos retrato", refKeyword: "butterfly lighting glamour beauty" },
  { id: "loop", name: "Loop lighting", desc: "Retrato natural suave", group: "Clásicos retrato", refKeyword: "loop lighting portrait natural" },
  { id: "broad", name: "Broad lighting", desc: "Cara ancha iluminada", group: "Clásicos retrato", refKeyword: "broad lighting portrait" },
  { id: "short", name: "Short lighting", desc: "Cara estrecha, delgazante", group: "Clásicos retrato", refKeyword: "short lighting portrait dramatic" },
  { id: "clamshell", name: "Clamshell", desc: "Beauty glamour simétrico", group: "Clásicos retrato", refKeyword: "clamshell lighting beauty fashion" },
  // KEY / EXPOSICIÓN
  { id: "high-key", name: "High-key", desc: "Brillante sombras suaves", group: "Key / Exposición", refKeyword: "high key bright photography" },
  { id: "low-key", name: "Low-key", desc: "Oscuro sombras profundas", group: "Key / Exposición", refKeyword: "low key dark moody photography" },
  { id: "chiaroscuro", name: "Chiaroscuro", desc: "Caravaggio, contraste extremo", group: "Key / Exposición", refKeyword: "chiaroscuro caravaggio painting" },
  { id: "tenebrism", name: "Tenebrism", desc: "Sujeto iluminado fondo negro", group: "Key / Exposición", refKeyword: "tenebrism dark painting baroque" },
  { id: "hard-split", name: "Hard split high-contrast", desc: "Negro absoluto + blanco puro", group: "Key / Exposición", refKeyword: "high contrast black white" },
  { id: "single-source-motivated", name: "Single-source motivated", desc: "Una sola fuente realista", group: "Key / Exposición", refKeyword: "single source light moody" },
  // NATURAL / AMBIENTE
  { id: "natural", name: "Natural light only", desc: "Solo luz disponible, realista", group: "Natural / Ambiente", refKeyword: "natural light cinematography portrait" },
  { id: "golden-hour", name: "Golden hour", desc: "Cálido dorado mágico", group: "Natural / Ambiente", refKeyword: "golden hour warm sunset" },
  { id: "blue-hour", name: "Blue hour", desc: "Twilight melancólico", group: "Natural / Ambiente", refKeyword: "blue hour twilight cinematic" },
  { id: "magic-hour", name: "Magic hour", desc: "Crepúsculo justo después puesta", group: "Natural / Ambiente", refKeyword: "magic hour film cinematography" },
  { id: "harsh-noon", name: "Harsh noon sun", desc: "Sombras duras, alto contraste", group: "Natural / Ambiente", refKeyword: "harsh midday sun shadow" },
  { id: "overcast", name: "Overcast diffuse", desc: "Nublado plano suave", group: "Natural / Ambiente", refKeyword: "overcast cloudy soft light" },
  { id: "moonlight", name: "Moonlight", desc: "Azul frío nocturno", group: "Natural / Ambiente", refKeyword: "moonlight blue night" },
  { id: "dappled-light", name: "Dappled / Foliage shadows", desc: "Sombras de hojas, motivos", group: "Natural / Ambiente", refKeyword: "dappled light forest sunlight" },
  { id: "god-rays", name: "God rays / Volumetric", desc: "Rayos visibles atmósfera", group: "Natural / Ambiente", refKeyword: "god rays volumetric forest" },
  { id: "sun-flare", name: "Sun flare / Backlit sun", desc: "Sol directo, halo, flares", group: "Natural / Ambiente", refKeyword: "sun flare lens golden" },
  // PRACTICALS
  { id: "candlelight", name: "Candlelight", desc: "Cálido íntimo flicker", group: "Practicals", refKeyword: "candlelight portrait warm" },
  { id: "lantern-interior", name: "Lantern interior", desc: "Luz de lámpara doméstica", group: "Practicals", refKeyword: "lantern interior warm" },
  { id: "neon", name: "Neon / Practical", desc: "Cyberpunk urban night", group: "Practicals", refKeyword: "neon lights cyberpunk night" },
  { id: "fluorescent", name: "Fluorescent", desc: "Verde clínico oficina", group: "Practicals", refKeyword: "fluorescent green clinical office" },
  { id: "tungsten", name: "Tungsten / Warm bulb", desc: "Cálido naranja hogar", group: "Practicals", refKeyword: "tungsten warm bulb interior" },
  { id: "firelight", name: "Firelight / Bonfire", desc: "Anaranjado dinámico", group: "Practicals", refKeyword: "firelight bonfire orange" },
  { id: "tv-glow", name: "TV / Screen glow", desc: "Pantalla azul-blanco intermitente", group: "Practicals", refKeyword: "tv screen glow night" },
  { id: "computer-screen", name: "Computer screen glow", desc: "Cara iluminada por monitor", group: "Practicals", refKeyword: "computer screen face blue" },
  { id: "neon-sign", name: "Neon sign reflections", desc: "Letreros reflejos color saturado", group: "Practicals", refKeyword: "neon sign reflection rain" },
  { id: "police-lights", name: "Police / Emergency lights", desc: "Rojo-azul intermitente", group: "Practicals", refKeyword: "police emergency lights night" },
  { id: "sodium-lamp", name: "Sodium street lamp", desc: "Naranja monocromático urbano", group: "Practicals", refKeyword: "sodium street lamp orange" },
  { id: "mercury-vapor", name: "Mercury vapor", desc: "Verde-azul industrial frío", group: "Practicals", refKeyword: "mercury vapor industrial blue" },
  // ESTUDIO
  { id: "softbox-flat", name: "Softbox flat key", desc: "Luz suave directa, beauty", group: "Estudio", refKeyword: "softbox studio portrait soft" },
  { id: "ring-light", name: "Ring light", desc: "Halo en pupilas, fashion", group: "Estudio", refKeyword: "ring light fashion beauty" },
  { id: "kino-flo", name: "Kino Flo banks", desc: "Fluorescente cine balanceado", group: "Estudio", refKeyword: "film set lighting kino" },
  { id: "china-ball", name: "China ball / Paper lantern", desc: "Esfera 360° suave", group: "Estudio", refKeyword: "china ball paper lantern set" },
  { id: "led-panel", name: "LED panel ARRI Skypanel", desc: "Profesional ajustable", group: "Estudio", refKeyword: "led panel film set" },
  { id: "hmi-bounce", name: "HMI bounce off ceiling", desc: "Daylight rebotada, diffuse", group: "Estudio", refKeyword: "bounce light cinematography" },
  // EFECTOS
  { id: "silhouette", name: "Silhouette / Backlit", desc: "Sujeto negro contraluz", group: "Efectos", refKeyword: "silhouette backlit dramatic" },
  { id: "noir-blinds", name: "Film noir venetian blinds", desc: "Sombras estrías detective", group: "Efectos", refKeyword: "film noir venetian blinds shadow" },
  { id: "cucoloris", name: "Cucoloris / Cookie", desc: "Sombras patrones break-up", group: "Efectos", refKeyword: "cucoloris cookie shadow pattern" },
  { id: "gobo-pattern", name: "Gobo pattern", desc: "Forma proyectada (ventana, hojas)", group: "Efectos", refKeyword: "gobo light pattern window" },
  { id: "underwater-caustics", name: "Underwater caustics", desc: "Patrones acuáticos ondulados", group: "Efectos", refKeyword: "underwater caustics blue" },
  { id: "horror-underlit", name: "Horror underlit", desc: "Bajo barbilla, monstruoso", group: "Efectos", refKeyword: "horror underlit face dark" },
  { id: "halloween-gel", name: "Colored gel saturated", desc: "Gel saturado dramático", group: "Efectos", refKeyword: "colored gel cinematography" },
  { id: "stage", name: "Stage / Concert", desc: "Spots cambiantes, color washes", group: "Efectos", refKeyword: "concert stage lights performance" },
  { id: "edm-strobe", name: "EDM strobe / Lasers", desc: "Estrobo intermitente rave", group: "Efectos", refKeyword: "edm strobe lasers concert" },
  { id: "lightning-flash", name: "Lightning flash", desc: "Tormenta intermitente azul", group: "Efectos", refKeyword: "lightning flash storm night" },
  { id: "fluorescent-flicker", name: "Fluorescent flicker horror", desc: "Tubo rotando, dying", group: "Efectos", refKeyword: "flickering fluorescent horror" },
  { id: "projector-light", name: "Projector light", desc: "Cono cinematógrafo polvo", group: "Efectos", refKeyword: "projector beam dust cinema" },
  { id: "rim-only", name: "Rim only / Edge light", desc: "Solo borde sujeto, dramatic", group: "Efectos", refKeyword: "rim light edge dark" },
  { id: "top-light", name: "Top light hard", desc: "Cenital duro, interrogación", group: "Efectos", refKeyword: "top light interrogation hard" },
  { id: "cross-light", name: "Cross-light dual key", desc: "Dos fuentes opuestas", group: "Efectos", refKeyword: "cross light dramatic dual" },
  { id: "magic-hour-cross", name: "Magic hour cross-light", desc: "Sol bajo + reflector", group: "Efectos", refKeyword: "magic hour cross light film" }
];

export const LIGHTING_TONES = [
  { id: "warm", name: "Cálido (3200K)", color: "#FFA559" },
  { id: "neutral", name: "Neutro (5600K)", color: "#FFF4E0" },
  { id: "cool", name: "Frío (7500K)", color: "#A4C8FF" },
  { id: "amber", name: "Ámbar profundo", color: "#FF8C42" },
  { id: "blue", name: "Azul cinema", color: "#4A90E2" },
  { id: "teal-orange", name: "Teal & Orange", color: "#FF7E5F" },
  { id: "magenta", name: "Magenta cyberpunk", color: "#FF006E" },
  { id: "green", name: "Verde matrix", color: "#00FF88" },
  { id: "red", name: "Rojo dramático", color: "#FF003C" },
  { id: "purple", name: "Púrpura nocturno", color: "#8338EC" },
  { id: "monochrome", name: "Monocromo B&N", color: "#888888" },
  { id: "sepia", name: "Sepia vintage", color: "#C9A96E" }
];

// ============= MOODS VISUALES con refs visuales =============
export const VISUAL_MOODS = [
  { id: "cinematic", name: "Cinemático épico", desc: "Hollywood blockbuster", refKeyword: "cinematic film still epic" },
  { id: "documentary", name: "Documental", desc: "Realista observacional", refKeyword: "documentary photography candid" },
  { id: "noir", name: "Film Noir", desc: "Sombras fatalidad B&N", refKeyword: "film noir black white detective" },
  { id: "neo-noir", name: "Neo-Noir", desc: "Blade Runner Drive", refKeyword: "neo noir blade runner aesthetic" },
  { id: "horror", name: "Horror", desc: "Tensión oscuridad", refKeyword: "horror film cinematography dark" },
  { id: "thriller", name: "Thriller", desc: "Suspense paleta fría", refKeyword: "thriller cinematography moody" },
  { id: "romance", name: "Romance", desc: "Cálido soft dorado", refKeyword: "romantic cinematography warm" },
  { id: "comedy", name: "Comedia", desc: "Brillante saturado", refKeyword: "comedy film bright colorful" },
  { id: "drama", name: "Drama", desc: "Realista paleta natural", refKeyword: "dramatic film cinematography emotional" },
  { id: "sci-fi", name: "Sci-Fi", desc: "Frío tech neón", refKeyword: "sci fi film aesthetic futuristic" },
  { id: "cyberpunk", name: "Cyberpunk", desc: "Neón rosa/cian lluvia", refKeyword: "cyberpunk neon rain city" },
  { id: "fantasy", name: "Fantasy", desc: "Mágico saturado épico", refKeyword: "fantasy film epic landscape" },
  { id: "western", name: "Western", desc: "Polvo dorado árido", refKeyword: "western film desert dusty" },
  { id: "action", name: "Action Hollywood", desc: "Multicut alto impacto", refKeyword: "action film explosion cinematic" },
  { id: "wes-anderson", name: "Wes Anderson", desc: "Pastel simétrico centrado", refKeyword: "wes anderson aesthetic pastel symmetry" },
  { id: "tarantino", name: "Tarantino", desc: "Saturado kitsch", refKeyword: "tarantino film aesthetic" },
  { id: "kubrick", name: "Kubrick", desc: "Simétrico one-point", refKeyword: "kubrick cinematography symmetry" },
  { id: "lynch", name: "Lynch surreal", desc: "Onírico oscuro", refKeyword: "david lynch surreal aesthetic" },
  { id: "fincher", name: "Fincher", desc: "Verde-amarillo frío", refKeyword: "fincher cinematography green yellow" },
  { id: "deakins", name: "Roger Deakins", desc: "Naturalista, Blade Runner 2049", refKeyword: "roger deakins cinematography" },
  { id: "studio-ghibli", name: "Studio Ghibli", desc: "Anime cálido naturaleza", refKeyword: "studio ghibli aesthetic warm" },
  { id: "anime-90s", name: "Anime 90s", desc: "Cel-shaded grano TV", refKeyword: "90s anime aesthetic retro" },
  { id: "cell-shaded", name: "Cel-shaded 3D", desc: "Animación stylized", refKeyword: "cel shaded animation" },
  { id: "stop-motion", name: "Stop-motion", desc: "Wes Anderson, Laika", refKeyword: "stop motion animation craft" },
  { id: "music-video-style", name: "Music Video", desc: "Rápido color extremo", refKeyword: "music video aesthetic colorful" },
  { id: "fashion", name: "Fashion editorial", desc: "Vogue glossy slow-mo", refKeyword: "fashion editorial photography vogue" },
  { id: "vaporwave", name: "Vaporwave", desc: "Pink/cyan retro 80s", refKeyword: "vaporwave aesthetic 80s pink" },
  { id: "synthwave", name: "Synthwave", desc: "Neón sunset retrofuturismo", refKeyword: "synthwave neon sunset retro" },
  { id: "retrofuturism", name: "Retrofuturismo 70s", desc: "Solaris Tarkovsky", refKeyword: "70s retrofuturism aesthetic" },
  { id: "minimalist", name: "Minimalista", desc: "Limpio vacío japonés", refKeyword: "minimalist cinematography clean" },
  { id: "maximalist", name: "Maximalista", desc: "Saturado denso", refKeyword: "maximalist film aesthetic dense" },
  { id: "found-footage", name: "Found footage VHS", desc: "Lo-fi glitch", refKeyword: "vhs aesthetic glitch retro" },
  { id: "super-8-nostalgic", name: "Super 8 nostálgico", desc: "Grano cálido home movie", refKeyword: "super 8 home movie nostalgic" },
  { id: "a24", name: "A24 indie", desc: "Hereditary, Moonlight, soft anguish", refKeyword: "a24 film aesthetic indie" },
  { id: "korean-thriller", name: "Korean thriller", desc: "Bong Joon-ho, Park Chan-wook", refKeyword: "korean thriller cinematography" },
  { id: "ozu-japanese", name: "Ozu / Japanese classic", desc: "Tatami shot, contemplativo", refKeyword: "japanese cinema contemplative" }
];

export const STORY_TEMPLATES = [
  { label: "🎬 Detective Noir", text: "Un detective con gabardina sale de un coche bajo la lluvia, en una calle de neón nocturna. Camina hacia la cámara mientras el humo de su cigarrillo asciende. Se detiene. Mira fuera de cuadro. Su expresión es dura, con dudas." },
  { label: "🚗 Ad coche", text: "Un coche deportivo eléctrico atraviesa un paisaje desértico al amanecer. Polvo dorado tras los neumáticos. La cámara lo sigue lateralmente a alta velocidad. El coche frena en una colina, revelando una vista épica del desierto." },
  { label: "🍔 Producto food", text: "Una hamburguesa premium con queso fundido derritiéndose sobre la carne, sobre fondo dorado. Cámara orbita lentamente, revelando textura, vapor caliente, semillas del pan brioche tostado." },
  { label: "💃 Música/Performance", text: "Una bailarina solitaria en un escenario teatral oscuro. Spot blanco la ilumina desde arriba. Comienza un movimiento contemporáneo, brazos extendidos, gira mientras el vestido fluye. Energía y libertad." },
  { label: "🦖 Acción épica", text: "Un héroe con armadura corre por una calle en ruinas, esquivando escombros. Una explosión detrás. Salta sobre un coche en llamas. Aterriza en cámara lenta. Mira hacia arriba: una nave alienígena enorme oscurece el cielo." },
  { label: "💔 Drama íntimo", text: "Una mujer joven está sentada en la cocina de noche. Solo la luz de la nevera la ilumina. Sostiene una taza de té frío. Una lágrima cae. Toma aliento. Endurece la mirada." },
  { label: "🔧 BRIEF: Spot Instagram", text: "BRIEF TÉCNICO: Necesito un spot de 8 segundos vertical para Instagram Reels. Marca de café premium artesanal. Tono cálido, target 30-45 años urbano. Debe transmitir calidad, ritual matutino, lujo accesible. Termina con plano del producto. Sin diálogo, solo música ambient jazz suave." },
  { label: "🔧 BRIEF: Trailer corto", text: "BRIEF DESARROLLO: Trailer de 15s para corto de terror psicológico. Multishot. Setting: casa rural aislada. Protagonista: mujer 30 años descubriendo algo sobrenatural. Quiero tensión creciente, paleta verde-amarilla tipo Fincher, terminar con jump scare implícito (sin mostrar la criatura)." }
];

export const PROFILES = [
  { id: "mateo", name: "H. Mateo Prio Sánchez", initials: "MP", color: "#22d3ee", icon: "🎬" },
  { id: "paula", name: "Paula Moneta", initials: "PM", color: "#f472b6", icon: "✨" }
];

// Helper: URL de imagen de referencia desde Unsplash
export const refImage = (keyword) => 
  `https://source.unsplash.com/featured/280x180/?${encodeURIComponent(keyword)}`;
