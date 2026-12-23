export const SITE_DOMAIN = "QueFundaLeQueda.com";
export const SITE_NAME = "QueFundaLeQueda";
export const SITE_URL = "https://quefundalequeda.com";
export const SITE_TAGLINE =
  "Guía de Compatibilidad de Fundas, Teclados, Protectores y Lápices para Tablets y eReaders";
export const LAUNCH_DATE_ISO = "2026-12-18";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Perú",
  email: "info@charlielingan.com",
} as const;

export interface ClusterConfig {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  icon: string;
  description: string;
  metaDescription: string;
  accent: string;
  featuredDevices: string[];
}

export const CLUSTERS: ClusterConfig[] = [
  {
    id: "fundas-ipad",
    name: "Fundas y Accesorios para iPad",
    shortName: "Apple iPad",
    badge: "Ecosistema Apple",
    icon: "📱",
    description:
      "Compatibilidad exacta por código Axxxx, análisis de fundas magnéticas, antigolpes y con teclado para iPad Pro M4, iPad Air M2/M3, iPad 10ª/11ª Gen A16, iPad 9ª Gen y iPad mini.",
    metaDescription:
      "Guía de fundas compatibles para iPad Pro M4, iPad Air M2/M3, iPad 10ª y 11ª gen A16, iPad 9ª gen e iPad mini. Medidas exactas y reseñas reales de Amazon.",
    accent: "#38bdf8",
    featuredDevices: ["iPad 10ª / A16 (11ª)", "iPad Air 11\" / 13\" M2-M3", "iPad Pro 11\" / 13\" M4", "iPad mini 7 / 6"],
  },
  {
    id: "fundas-samsung-tab",
    name: "Fundas para Samsung Galaxy Tab",
    shortName: "Samsung Tab",
    badge: "Serie S & A",
    icon: "📐",
    description:
      "Matrices de compatibilidad por código SM-X y reseñas de fundas Book Cover, teclado y rugerizadas para Galaxy Tab S10/S9 Ultra, S10+/S9+, S9, S9 FE/FE+, Tab A9+/A9 y Tab S6 Lite.",
    metaDescription:
      "Encuentra qué funda le queda a tu Samsung Galaxy Tab S10, S9, S9 FE, A9+, A9 y S6 Lite. Compatibilidad S Pen, códigos SM-X y comparativas en Amazon.",
    accent: "#818cf8",
    featuredDevices: ["Galaxy Tab S10+ / Ultra", "Galaxy Tab S9 FE / FE+", "Galaxy Tab A9+ (11\")", "Galaxy Tab S6 Lite"],
  },
  {
    id: "fundas-xiaomi-pad",
    name: "Fundas para Xiaomi y Redmi Pad",
    shortName: "Xiaomi & Redmi",
    badge: "HyperOS Tablets",
    icon: "⚡",
    description:
      "Diferencias clave entre formato 3:2 y 16:10, fundas con teclado y soporte para Xiaomi Pad 7 / 7 Pro, Xiaomi Pad 6, Pad 6S Pro, Redmi Pad Pro / POCO Pad y Redmi Pad SE.",
    metaDescription:
      "Mejores fundas y compatibilidad real para Xiaomi Pad 7, Pad 6, Pad 6S Pro, Redmi Pad Pro, POCO Pad y Redmi Pad SE. Comparativas verificadas en Amazon.",
    accent: "#fb923c",
    featuredDevices: ["Xiaomi Pad 7 / 7 Pro", "Xiaomi Pad 6 (11\")", "Redmi Pad Pro / POCO Pad", "Redmi Pad SE 11\" / 8.7\""],
  },
  {
    id: "fundas-lenovo-huawei",
    name: "Fundas para Lenovo Tab y Huawei MatePad",
    shortName: "Lenovo & Huawei",
    badge: "Android & HarmonyOS",
    icon: "🛡️",
    description:
      "Identificación por referencia TBxxxFU y compatibilidad de fundas folio, infantiles EVA y teclados para Lenovo Tab M11, P12, Tab Plus, M10 Plus y Huawei MatePad 11.5 / 11.5\"S PaperMatte.",
    metaDescription:
      "Fundas compatibles para Lenovo Tab M11, P12, Tab Plus, M10 Plus y Huawei MatePad 11.5, 11.5\"S PaperMatte y SE 11. Guías de ajuste y precios en Amazon.",
    accent: "#34d399",
    featuredDevices: ["Lenovo Tab M11", "Lenovo Tab P12 (12.7\")", "MatePad 11.5\"S PaperMatte", "MatePad SE 11\""],
  },
  {
    id: "fundas-kindle",
    name: "Fundas y Accesorios para Amazon Kindle",
    shortName: "Amazon Kindle",
    badge: "Lectores eInk",
    icon: "📖",
    description:
      "Guías de identificación por prefijo de serie y mejores fundas con auto-reposo, correa de mano y clear case para Kindle Paperwhite 12ª Gen (7\"), Colorsoft, Kindle Básico, Scribe y Oasis.",
    metaDescription:
      "Descubre qué funda le queda a tu Amazon Kindle Paperwhite 12ª gen, Colorsoft, Kindle Básico 11ª gen, Scribe y Oasis. Reseñas oficiales, CoBak, MoKo y Fintie.",
    accent: "#d4a359",
    featuredDevices: ["Paperwhite 12ª Gen (7\")", "Kindle Colorsoft (7\")", "Kindle Básico 11ª Gen", "Kindle Scribe (10.2\")"],
  },
  {
    id: "fundas-kobo-ereaders",
    name: "Fundas para Kobo y Lectores eInk",
    shortName: "Kobo & eReaders",
    badge: "Color & Blanco/Negro",
    icon: "📚",
    description:
      "Compatibilidad exacta de fundas SleepCover, origami y TPU transparente para Kobo Clara Colour, Clara BW, Clara 2E, Kobo Libra Colour, Libra 2, Sage, Elipsa 2E y lectores Onyx Boox.",
    metaDescription:
      "Fundas compatibles para Kobo Clara Colour, Clara BW, Libra Colour, Libra 2, Elipsa 2E y Boox. Comparativas de Kobo SleepCover oficial, TUDIA y MoKo.",
    accent: "#f472b6",
    featuredDevices: ["Kobo Clara Colour / BW", "Kobo Libra Colour (7\")", "Kobo Elipsa 2E", "Kobo Libra 2 / Sage"],
  },
  {
    id: "protectores-y-lapices",
    name: "Protectores de Pantalla y Lápices Digitales",
    shortName: "Protectores y Lápices",
    badge: "Dibujo y Escritura",
    icon: "✏️",
    description:
      "Comparativas de láminas textura papel (Paperlike, Bellemond, ESR), cristal templado 9H con marco guía, lápices activos (Apple Pencil, Crayon, Metapen), Wacom EMR y puntas de repuesto.",
    metaDescription:
      "Mejores protectores textura papel, cristal templado 9H y lápices digitales compatibles para iPad, Samsung Tab, Xiaomi, Lenovo, Kindle Scribe y Kobo.",
    accent: "#2dd4bf",
    featuredDevices: ["Paperlike 2.1 / Bellemond", "Apple Pencil Pro / USB-C", "Metapen & Logitech Crayon", "Staedtler EMR / S Pen"],
  },
  {
    id: "teclados-y-soportes",
    name: "Fundas con Teclado, Sleeves y Soportes",
    shortName: "Teclados y Soportes",
    badge: "Productividad y Viaje",
    icon: "⌨️",
    description:
      "Análisis de fundas teclado con trackpad y letra Ñ, teclados Bluetooth portátiles, maletines acolchados Tomtoc y soportes ergonómicos de aluminio o brazos articulados de cama.",
    metaDescription:
      "Comparativas de fundas con teclado para iPad y Samsung Tab, fundas sleeve acolchadas Tomtoc y soportes de aluminio o brazo articulado en Amazon.",
    accent: "#a78bfa",
    featuredDevices: ["Logitech Combo Touch", "Magic Keyboard M4", "Tomtoc Portfolio A13", "Soportes Lamicall / Ugreen"],
  },
];

export function getClusterById(id: string): ClusterConfig | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
