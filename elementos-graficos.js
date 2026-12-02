// ==========================================
// BASE DE DATOS GRÁFICA · DIGITAL INVITATIONS CREATOR
// ==========================================

// 1. TUS 33 PNGs SUBIDOS EN LA RAÍZ DE MAIN
const MIS_PNGS = [
  { archivo: "png-clipart-flower-flowers-flowers-pink-poppies-with-blue-background-flower-arranging-branch-thumbnail.png", nombre: "Amapolas Rosas", categoria: "floral", zona: "esquinas" },
  { archivo: "png-clipart-garden-roses-centifolia-roses-floral-design-cut-flowers-flower-bouquet-hand-painted-flowers-background-pink-rose-watercolor-painting-flower-arranging-thumbnail.png", nombre: "Rosas Acuarela", categoria: "floral", zona: "esquinas" },
  { archivo: "png-transparent-dried-flowers-flowers-wildflowers-thumbnail (1).png", nombre: "Flores Secas 2", categoria: "floral", zona: "cabecera" },
  { archivo: "png-transparent-dried-flowers-flowers-wildflowers-thumbnail.png", nombre: "Flores Secas 1", categoria: "floral", zona: "cabecera" },
  { archivo: "png-transparent-flowers-flowers-decoration-flowers-clipart.png", nombre: "Ramo Decorativo", categoria: "floral", zona: "cabecera" },
  { archivo: "png-transparent-pink-cherry-blossom-cherry-blossom-pink-peach-blossom-in-full-bloom-branch-flower-fruit-nut-thumbnail.png", nombre: "Flor de Cerezo", categoria: "floral", zona: "esquinas" },
  { archivo: "png-transparent-pink-flowers-watercolor-painting-pink-watercolor-flowers-in-full-bloom-pink-peony-flower-illustration-watercolor-leaves-wedding-color-thumbnail.png", nombre: "Peonías Acuarela", categoria: "floral", zona: "esquinas" },
  { archivo: "png-transparent-wedding-invitation-birthday-convite-greeting-card-painted-bright-flowers-leaves-petals-pink-petaled-flowers-illustration-watercolor-painting-watercolor-leaves-flower-arr.png", nombre: "Arreglo Boda/XV", categoria: "celebracion", zona: "esquinas" },
  { archivo: "png-transparent-white-flowers-decoration-flower-white-flowers-decoration-flower-thumbnail.png", nombre: "Flores Blancas", categoria: "floral", zona: "cabecera" },
  { archivo: "png-transparent-white-flowers-decoration-white-blue-leaves-stars-thumbnail.png", nombre: "Blancas & Estrellas", categoria: "celebracion", zona: "esquinas" },
  { archivo: "pngwing.com (1).png", nombre: "PNG Extra 01", categoria: "floral", zona: "cabecera" },
  { archivo: "pngwing.com (2).png", nombre: "PNG Extra 02", categoria: "floral", zona: "cabecera" },
  { archivo: "pngwing.com (3).png", nombre: "PNG Extra 03", categoria: "floral", zona: "cabecera" },
  { archivo: "pngwing.com (4).png", nombre: "PNG Extra 04", categoria: "floral", zona: "cabecera" },
  { archivo: "pngwing.com (5).png", nombre: "PNG Extra 05", categoria: "floral", zona: "cabecera" },
  { archivo: "pngwing.com (6).png", nombre: "PNG Extra 06", categoria: "floral", zona: "cabecera" },
  { archivo: "pngwing.com (10).png", nombre: "PNG Extra 10", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (11).png", nombre: "PNG Extra 11", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (12).png", nombre: "PNG Extra 12", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (13).png", nombre: "PNG Extra 13", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (14).png", nombre: "PNG Extra 14", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (15).png", nombre: "PNG Extra 15", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (16).png", nombre: "PNG Extra 16", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (17).png", nombre: "PNG Extra 17", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (18).png", nombre: "PNG Extra 18", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (19).png", nombre: "PNG Extra 19", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (20).png", nombre: "PNG Extra 20", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (21).png", nombre: "PNG Extra 21", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (22).png", nombre: "PNG Extra 22", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (23).png", nombre: "PNG Extra 23", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (24).png", nombre: "PNG Extra 24", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (25).png", nombre: "PNG Extra 25", categoria: "celebracion", zona: "cabecera" },
  { archivo: "pngwing.com (26).png", nombre: "PNG Extra 26", categoria: "celebracion", zona: "cabecera" }
];

const PNGS_PROCESADOS = MIS_PNGS.map((item, idx) => ({
  id: `png-${idx}`,
  nombre: item.nombre,
  tipo: "png",
  categoria: item.categoria || "floral",
  zonaSugerida: item.zona || "cabecera",
  src: `./${encodeURIComponent(item.archivo)}`
}));

// 2. VECTORES SVG RECOLOREABLES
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
          </svg>`
  }
];

// 3. CATÁLOGO UNIFICADO
const BASE_GRAFICOS = [...PNGS_PROCESADOS, ...VECTORES_SVG];
