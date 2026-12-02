// ==========================================
// BASE DE DATOS GRÁFICA · DIGITAL INVITATIONS CREATOR
// ==========================================

// 1. LISTA DE TUS IMÁGENES PNG (Súbelas a la carpeta assets/png/ en GitHub)
// Ejemplo: { archivo: "peonia-acuarela.png", nombre: "Peonía Acuarela", categoria: "floral", zona: "esquinas" }
const MIS_PNGS = [
  // Agrega aquí tus archivos .png cuando los subas a assets/png/
];

const PNGS_PROCESADOS = MIS_PNGS.map((item, idx) => ({
  id: `png-${idx}-${item.archivo}`,
  nombre: item.nombre,
  tipo: "png",
  categoria: item.categoria || "floral",
  zonaSugerida: item.zona || "cabecera",
  src: `./assets/png/${item.archivo}`
}));

// 2. VECTORES SVG RECOLOREABLES (Cambian de color con el selector de Acento)
const VECTORES_SVG = [
  {
    id: "limpio-punto",
    nombre: "Punto Minimal",
    tipo: "svg",
    categoria: "geometrico",
    zonaSugerida: "cabecera",
    svg: `<svg viewBox="0 0 60 20" class="w-full h-full"><circle cx="30" cy="10" r="2.2" fill="currentColor"/></svg>`
  },
  {
    id: "linea-rombo",
    nombre: "Línea & Rombo",
    tipo: "svg",
    categoria: "geometrico",
    zonaSugerida: "cabecera",
    svg: `<svg viewBox="0 0 120 24" fill="none" stroke="currentColor" stroke-width="1.2" class="w-full h-full">
            <line x1="15" y1="12" x2="52" y2="12"/>
            <polygon points="60,8 64,12 60,16 56,12" fill="currentColor"/>
            <line x1="68" y1="12" x2="105" y2="12"/>
          </svg>`
  },
  {
    id: "rama-olivo",
    nombre: "Rama de Olivo",
    tipo: "svg",
    categoria: "floral",
    zonaSugerida: "cabecera",
    svg: `<svg viewBox="0 0 120 48" fill="none" stroke="currentColor" stroke-width="1.3" class="w-full h-full">
            <path d="M16 32 Q60 14 104 32" stroke-linecap="round"/>
            <path d="M36 24 C32 13, 43 11, 43 21" fill="currentColor" fill-opacity="0.18"/>
            <path d="M60 20 C57 9, 66 9, 64 20" fill="currentColor" fill-opacity="0.18"/>
            <path d="M84 24 C82 13, 92 15, 86 25" fill="currentColor" fill-opacity="0.18"/>
            <path d="M48 23 C46 34, 56 34, 53 22" fill="currentColor" fill-opacity="0.18"/>
            <path d="M72 23 C70 34, 80 34, 77 22" fill="currentColor" fill-opacity="0.18"/>
          </svg>`
  },
  {
    id: "flor-botanica",
    nombre: "Flor Botánica",
    tipo: "svg",
    categoria: "floral",
    zonaSugerida: "cabecera",
    svg: `<svg viewBox="0 0 80 50" fill="none" stroke="currentColor" stroke-width="1.25" class="w-full h-full">
            <path d="M40 45 V25"/>
            <path d="M40 35 C31 33, 29 26, 36 26"/>
            <path d="M40 31 C49 29, 51 22, 44 22"/>
            <circle cx="40" cy="17" r="6.5" fill="currentColor" fill-opacity="0.12"/>
            <path d="M35 12 C37 7, 43 7, 45 12"/>
            <path d="M34 19 C29 18, 30 23, 35 22"/>
            <path d="M46 19 C51 18, 50 23, 45 22"/>
          </svg>`
  },
  {
    id: "corona-laurel",
    nombre: "Corona Laurel",
    tipo: "svg",
    categoria: "floral",
    zonaSugerida: "cabecera",
    svg: `<svg viewBox="0 0 100 50" fill="none" stroke="currentColor" stroke-width="1.3" class="w-full h-full">
            <path d="M30 11 C20 25, 27 40, 45 43" stroke-linecap="round"/>
            <path d="M70 11 C80 25, 73 40, 55 43" stroke-linecap="round"/>
            <circle cx="50" cy="43" r="2.2" fill="currentColor"/>
            <ellipse cx="25" cy="21" rx="4.2" ry="2" transform="rotate(-28 25 21)" fill="currentColor" fill-opacity="0.22"/>
            <ellipse cx="75" cy="21" rx="4.2" ry="2" transform="rotate(28 75 21)" fill="currentColor" fill-opacity="0.22"/>
            <ellipse cx="31" cy="33" rx="4.2" ry="2" transform="rotate(-58 31 33)" fill="currentColor" fill-opacity="0.22"/>
            <ellipse cx="69" cy="33" rx="4.2" ry="2" transform="rotate(58 69 33)" fill="currentColor" fill-opacity="0.22"/>
          </svg>`
  },
  {
    id: "ramo-esquina",
    nombre: "Ramo Esquina",
    tipo: "svg",
    categoria: "floral",
    zonaSugerida: "esquinas",
    svg: `<svg viewBox="0 0 90 90" fill="none" stroke="currentColor" stroke-width="1.3" class="w-full h-full">
            <path d="M12 78 Q38 45 68 18" stroke-linecap="round"/>
            <path d="M28 58 C18 52, 22 40, 34 46" fill="currentColor" fill-opacity="0.16"/>
            <path d="M44 40 C36 28, 48 22, 54 33" fill="currentColor" fill-opacity="0.16"/>
            <path d="M38 52 C48 60, 58 52, 48 44" fill="currentColor" fill-opacity="0.16"/>
            <circle cx="58" cy="24" r="5" fill="currentColor" fill-opacity="0.2"/>
          </svg>`
  },
  {
    id: "destello-editorial",
    nombre: "Destellos",
    tipo: "svg",
    categoria: "geometrico",
    zonaSugerida: "cabecera",
    svg: `<svg viewBox="0 0 80 46" fill="currentColor" class="w-full h-full">
            <path d="M40 5 L42.8 19.2 L57 22 L42.8 24.8 L40 39 L37.2 24.8 L23 22 L37.2 19.2 Z"/>
            <path d="M18 11 L19.2 15.8 L24 17 L19.2 18.2 L18 23 L16.8 18.2 L12 17 L16.8 15.8 Z" opacity="0.55"/>
            <path d="M62 11 L63.2 15.8 L68 17 L63.2 18.2 L62 23 L60.8 18.2 L56 17 L60.8 15.8 Z" opacity="0.55"/>
          </svg>`
  },
  {
    id: "alianzas-bodas",
    nombre: "Alianzas",
    tipo: "svg",
    categoria: "geometrico",
    zonaSugerida: "cabecera",
    svg: `<svg viewBox="0 0 80 45" fill="none" stroke="currentColor" stroke-width="1.35" class="w-full h-full">
            <circle cx="34" cy="23" r="10.5"/>
            <circle cx="46" cy="23" r="10.5"/>
          </svg>`
  },
  {
    id: "marco-rombo",
    nombre: "Sello Rombo",
    tipo: "svg",
    categoria: "geometrico",
    zonaSugerida: "cabecera",
    svg: `<svg viewBox="0 0 80 48" fill="none" stroke="currentColor" stroke-width="1.25" class="w-full h-full">
            <polygon points="40,4 58,24 40,44 22,24"/>
            <polygon points="40,9 53,24 40,39 27,24" stroke-opacity="0.45"/>
            <circle cx="40" cy="24" r="2" fill="currentColor"/>
          </svg>`
  },
  {
    id: "copas-brindis",
    nombre: "Brindis",
    tipo: "svg",
    categoria: "celebracion",
    zonaSugerida: "cabecera",
    svg: `<svg viewBox="0 0 90 48" fill="none" stroke="currentColor" stroke-width="1.35" class="w-full h-full">
            <path d="M32 11 L39 11 L37 24 C36 27, 31 27, 30 24 Z" fill="currentColor" fill-opacity="0.14"/>
            <line x1="33.5" y1="27" x2="32.5" y2="39"/><line x1="28.5" y1="39" x2="36.5" y2="39"/>
            <path d="M53 11 L60 11 L62 24 C61 27, 56 27, 55 24 Z" fill="currentColor" fill-opacity="0.14"/>
            <line x1="58.5" y1="27" x2="59.5" y2="39"/><line x1="55.5" y1="39" x2="63.5" y2="39"/>
            <circle cx="45" cy="9" r="1.5" fill="currentColor"/>
          </svg>`
  },
  {
    id: "nube-luna",
    nombre: "Nube & Luna",
    tipo: "svg",
    categoria: "infantil",
    zonaSugerida: "cabecera",
