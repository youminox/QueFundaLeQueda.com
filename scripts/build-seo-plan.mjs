#!/usr/bin/env node
/**
 * Generates data/seo-plan.json (240 unique, zero-cannibalization Spanish articles)
 * for QueFundaLeQueda.com with Round-Robin ISR drip scheduling (48 Day-1 + 192 Vault).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-18";

const PHOTO_BRIEFS = {
  "mejores-fundas-ipad-10-y-11-generacion-a16": "Sleek modern 11-inch tablet inside a charcoal magnetic trifold folio case resting beside a slim white stylus and closed fabric notebook",
  "mejores-fundas-ipad-air-11-m2-m3": "Ultra-thin aluminum tablet propped at a 60-degree viewing angle on a detachable midnight navy magnetic stand folio case",
  "mejores-fundas-ipad-pro-11-y-13-m4": "Razor-thin OLED tablet in an architectural matte black origami magnetic folio case with subtle metallic camera ring bezel",
  "logitech-combo-touch-ipad-analisis-opiniones": "Tablet docked into a woven gray fabric detachable keyboard case with integrated glass trackpad and adjustable rear kickstand",
  "mejores-fundas-samsung-galaxy-tab-a9-plus": "Wide 11-inch dark slate tablet in a lightweight slim trifold protective folio case folded into a viewing triangle",
  "mejores-fundas-samsung-galaxy-tab-s9-fe": "Modern sage-tinted tablet with a rugged matte TPU protective case featuring a dedicated side slot holding a slim dark digital stylus",
  "mejores-fundas-samsung-galaxy-tab-s10-plus-y-ultra": "Large 14-inch flagship Android tablet mounted in a premium floating magnetic keyboard stand case on an executive desk",
  "mejores-fundas-xiaomi-pad-7-y-7-pro": "Crisp 3:2 ratio aluminum tablet in a sleek cognac vegan leather magnetic folio cover paired with a slim wireless stylus",
  "mejores-fundas-redmi-pad-pro-y-redmi-pad-se": "Large 12-inch entertainment tablet inside a translucent frosted-back protective folio case with mint-gray front cover folded back",
  "mejores-fundas-lenovo-tab-m11": "Student 11-inch tablet in a structured fabric book-style protective case with an elastic stylus loop and dark pen",
  "mejores-fundas-huawei-matepad-11-5-papermatte": "Anti-glare matte-screen 11.5-inch tablet in a minimalist sandstone vegan leather folio case angled for sketching beside a ceramic cup",
  "mejores-fundas-kindle-paperwhite-12-generacion-y-colorsoft": "Compact 7-inch waterproof e-reader inside a textured jade-green fabric magnetic sleep cover resting open on soft linen",
  "mejores-fundas-kindle-basico-11-generacion": "Ultralight 6-inch matcha-green e-reader wrapped in a crystal-clear slim TPU back shell case beside a folded knit blanket",
  "mejores-fundas-kindle-scribe": "Large 10.2-inch note-taking e-ink tablet resting in a warm tan leather folding folio cover with a classic-style digital pen in the loop",
  "mejores-fundas-kobo-clara-colour-y-bw": "Pocket-sized 6-inch e-reader in a textured cobalt blue origami stand sleep cover propped upright on a sunlit café table",
  "mejores-fundas-kobo-libra-colour": "Asymmetric 7-inch e-reader with physical page-turn buttons inside a sleek notebook-style folio cover holding a black magnetic stylus",
  "mejores-protectores-pantalla-textura-papel-ipad-tablets": "Close-up of a matte paper-textured screen protector applied cleanly over a tablet glass display with a fine-tip digital stylus resting diagonally",
  "mejores-lapices-digitales-ipad-y-tablets-amazon": "Curated flat-lay of three distinct slim digital styluses in matte white, graphite aluminum, and classic yellow-black hexagonal wood style beside a tablet edge",
  "mejores-fundas-con-teclado-ipad-calidad-precio": "Modern tablet mounted floating above a backlit compact wireless cantilever keyboard case with brushed metal hinge",
  "mejores-fundas-acolchadas-sleeves-y-soportes-tablet": "Structured water-resistant quilted charcoal tablet portfolio sleeve with reinforced corners next to a folded anodized aluminum desk stand",
};

const RAW_ENTRIES = [
  // =========================================================================
  // CLUSTER 1: fundas-ipad (15 trans: 6 top, 5 single, 1 type, 2 vs, 1 brand | 15 info)
  // =========================================================================
  ["t", "top-ranking", "fundas-ipad", "mejores-fundas-ipad-10-y-11-generacion-a16", "mejores fundas ipad 10 y 11 generacion a16", "Mejores Fundas para iPad 10 y 11 Gen A16 en Amazon", ["ESR Rebound Magnetic", "Logitech Combo Touch", "JETech Trifold", "Zugu Case", "Spigen Rugged Armor Pro"]],
  ["t", "top-ranking", "fundas-ipad", "mejores-fundas-ipad-air-11-m2-m3", "mejores fundas ipad air 11 m2 m3", "Mejores Fundas para iPad Air 11 M2 y M3 (Guía Real)", ["ESR Shift Magnetic", "Zugu Case Air 11", "Logitech Combo Touch Air", "MOFT Dynamic Folio", "JETech Magnética"]],
  ["t", "top-ranking", "fundas-ipad", "mejores-fundas-ipad-pro-11-y-13-m4", "mejores fundas ipad pro 11 y 13 m4", "Mejores Fundas para iPad Pro 11 y 13 M4 Ultrafino", ["Apple Magic Keyboard M4", "Pitaka MagEZ Folio 2", "Spigen Rugged Armor Pro M4", "ESR Shift M4", "Zugu Case M4"]],
  ["t", "top-ranking", "fundas-ipad", "mejores-fundas-ipad-air-13-m2-m3", "mejores fundas ipad air 13 m2 m3", "Mejores Fundas para iPad Air 13 M2 y M3 Compatibles", ["ESR Rebound 360 Air 13", "Logitech Combo Touch 13", "Spigen Ultra Hybrid Pro", "Tomtoc Portfolio A13", "Zugu Case Air 13"]],
  ["t", "top-ranking", "fundas-ipad", "mejores-fundas-ipad-mini-7-y-mini-6", "mejores fundas ipad mini 7 y 6", "Mejores Fundas para iPad mini 7 A17 Pro y mini 6", ["ESR Rebound Magnetic mini", "Zugu Case iPad mini", "Apple Smart Folio mini", "OtterBox Defender mini", "JETech Slim mini"]],
  ["t", "top-ranking", "fundas-ipad", "mejores-fundas-ipad-9-generacion", "mejores fundas ipad 9 generacion", "Mejores Fundas para iPad 9, 8 y 7 Gen de 10.2", ["Logitech Rugged Folio 10.2", "JETech Trifold 10.2", "Spigen Rugged Armor Pro", "Supcase UB Pro 10.2", "Fintie Giratoria 360"]],
  ["t", "single-product", "fundas-ipad", "logitech-combo-touch-ipad-analisis-opiniones", "logitech combo touch ipad opiniones", "Logitech Combo Touch para iPad: Análisis y Opiniones", ["Logitech Combo Touch", "Apple Magic Keyboard", "ESR Rebound Keyboard", "Logitech Rugged Folio"]],
  ["t", "single-product", "fundas-ipad", "zugu-case-ipad-analisis-proteccion", "zugu case ipad analisis opiniones", "Zugu Case para iPad: Análisis de Protección y Ángulos", ["Zugu Case iPad", "OtterBox Defender iPad", "ESR Shift Magnetic", "Spigen Rugged Armor Pro"]],
  ["t", "single-product", "fundas-ipad", "esr-shift-magnetic-case-ipad-analisis", "esr shift magnetic case ipad", "ESR Shift Magnetic Case iPad: Análisis y Compatibilidad", ["ESR Shift Magnetic Case", "ESR Rebound 360", "Zugu Case", "MOFT Dynamic Folio"]],
  ["t", "single-product", "fundas-ipad", "esr-rebound-magnetic-360-ipad-analisis", "esr rebound magnetic 360 ipad", "ESR Rebound Magnetic 360 iPad: Reseña y Opiniones", ["ESR Rebound Magnetic 360", "ESR Shift Magnetic", "Pitaka MagEZ Folio 2", "JETech Magnética"]],
  ["t", "single-product", "fundas-ipad", "pitaka-magez-folio-2-moft-dynamic-folio", "pitaka magez folio 2 ipad", "Pitaka MagEZ Folio 2 iPad: Análisis Ultraligero", ["Pitaka MagEZ Folio 2", "MOFT Dynamic Folio", "Apple Smart Folio", "ESR Rebound Magnetic"]],
  ["t", "product-type", "fundas-ipad", "fundas-magneticas-desmontables-ipad", "fundas magneticas desmontables ipad", "Mejores Fundas Magnéticas Desmontables para iPad", ["ESR Rebound 360", "ESR Shift Magnetic", "ESR Ascend Hybrid", "JETech Desmontable", "Logitech Combo Touch"]],
  ["t", "vs-comparison", "fundas-ipad", "zugu-case-vs-otterbox-defender-ipad", "zugu case vs otterbox defender", "Zugu Case vs OtterBox Defender: Qué Funda Elegir", ["Zugu Case iPad", "OtterBox Defender Series", "Supcase UB Pro", "Spigen Rugged Armor Pro"]],
  ["t", "vs-comparison", "fundas-ipad", "esr-vs-jetech-fundas-ipad-comparativa", "esr vs jetech fundas ipad", "ESR vs JETech: Comparativa de Fundas para iPad", ["ESR Rebound Magnetic", "JETech Trifold", "ESR Ascend Trifold", "JETech Giratoria 360"]],
  ["t", "brand", "fundas-ipad", "mejores-fundas-esr-gamas-comparativa", "fundas esr ipad opiniones gamas", "Mejores Fundas ESR: Comparativa de Todas sus Gamas", ["ESR Rebound", "ESR Shift Magnetic", "ESR Ascend Hybrid", "ESR Classic Hybrid", "ESR Rebound Keyboard"]],
  ["i", null, "fundas-ipad", "como-saber-que-modelo-ipad-tengo-codigo-a", "como saber que modelo de ipad tengo", "Cómo Saber Qué Modelo de iPad Tienes por Código A", ["ESR Rebound", "Zugu Case", "JETech"]],
  ["i", null, "fundas-ipad", "le-queda-funda-ipad-10-al-ipad-a16-11-gen", "le queda funda ipad 10 al ipad a16", "¿Le Queda la Funda del iPad 10 al Nuevo iPad A16?", ["ESR Rebound iPad 10/A16", "Logitech Combo Touch"]],
  ["i", null, "fundas-ipad", "sirve-funda-ipad-air-5-para-ipad-air-11-m2-m3", "funda ipad air 5 sirve para m2 m3", "¿Sirve la Funda del iPad Air 5 para Air 11 M2/M3?", ["ESR Shift Air 11", "Zugu Case Air 11"]],
  ["i", null, "fundas-ipad", "por-que-fundas-ipad-pro-anterior-no-sirven-m4", "fundas ipad pro anteriores no sirven m4", "Por Qué las Fundas del iPad Pro No Sirven en el M4", ["Pitaka MagEZ Folio 2", "Spigen Rugged Armor M4"]],
  ["i", null, "fundas-ipad", "compatibilidad-fundas-ipad-pro-12-9-y-air-13", "funda ipad pro 12.9 sirve ipad air 13", "Funda iPad Pro 12.9 en iPad Air 13: ¿Son Iguales?", ["ESR Rebound Air 13", "Logitech Combo Touch 13"]],
  ["i", null, "fundas-ipad", "sirve-funda-ipad-mini-6-para-ipad-mini-7", "funda ipad mini 6 sirve mini 7", "¿Sirve la Funda del iPad mini 6 para el mini 7?", ["ESR Rebound mini 7", "Zugu Case mini"]],
  ["i", null, "fundas-ipad", "comparten-funda-ipad-7-8-y-9-generacion", "funda ipad 7 8 9 generacion iguales", "¿Comparten Funda el iPad 7, 8 y 9 Generación?", ["JETech 10.2", "Logitech Rugged Folio"]],
  ["i", null, "fundas-ipad", "diferencia-funda-ipad-10-vs-ipad-air-10-9", "diferencia funda ipad 10 y ipad air", "Por Qué iPad 10 e iPad Air 5 No Comparten Funda", ["ESR Rebound iPad 10", "JETech iPad Air 5"]],
  ["i", null, "fundas-ipad", "carga-magnetica-apple-pencil-con-funda-puesta", "cargar apple pencil con funda puesta", "Cómo Cargar el Apple Pencil sin Quitar la Funda", ["ESR Rebound Magnetic", "Zugu Case", "Spigen Rugged Armor Pro"]],
  ["i", null, "fundas-ipad", "smart-connector-ipad-compatibilidad-generaciones", "smart connector ipad compatibilidad", "Smart Connector del iPad: Compatibilidad Real", ["Logitech Combo Touch", "Apple Magic Keyboard"]],
  ["i", null, "fundas-ipad", "funda-ipad-bloquea-touch-id-o-microfonos", "funda ipad tapa microfono touch id", "Qué Hacer si tu Funda de iPad Tapa Touch ID o Micro", ["ESR Classic Hybrid", "JETech Trifold"]],
  ["i", null, "fundas-ipad", "medidas-exactas-todos-modelos-ipad-milimetros", "medidas ipad en milimetros tabla", "Medidas Exactas de Todos los iPad en Milímetros", ["Tomtoc Sleeve 11", "Tomtoc Portfolio A13"]],
  ["i", null, "fundas-ipad", "limpiar-funda-silicona-smart-folio-apple-ipad", "como limpiar funda smart folio ipad", "Cómo Limpiar una Funda Smart Folio y de Silicona", ["Apple Smart Folio", "MOFT Dynamic Folio"]],
  ["i", null, "fundas-ipad", "funda-gruesa-ipad-calienta-bateria-juegos", "funda gruesa calienta el ipad", "¿Una Funda Gruesa Sobrecalienta tu iPad al Jugar?", ["Zugu Case", "ESR Rebound 360"]],
  ["i", null, "fundas-ipad", "elegir-funda-ipad-wifi-vs-cellular-antenas", "diferencia funda ipad wifi y cellular", "Funda iPad Wi-Fi vs Cellular: ¿Importa la Antena?", ["ESR Rebound Magnetic", "Spigen Ultra Hybrid"]],

  // =========================================================================
  // CLUSTER 2: fundas-samsung-tab (15 trans: 6 top, 4 single, 2 type, 2 vs, 1 brand | 15 info)
  // =========================================================================
  ["t", "top-ranking", "fundas-samsung-tab", "mejores-fundas-samsung-galaxy-tab-a9-plus", "mejores fundas samsung galaxy tab a9 plus", "Mejores Fundas Samsung Galaxy Tab A9+ de 11", ["Spigen Rugged Armor Pro A9+", "JETech Tab A9+", "Fintie Slim A9+", "Samsung Book Cover A9+", "Supcase UB Pro A9+"]],
  ["t", "top-ranking", "fundas-samsung-tab", "mejores-fundas-samsung-galaxy-tab-s9-fe", "mejores fundas samsung galaxy tab s9 fe", "Mejores Fundas Samsung Galaxy Tab S9 FE (10.9)", ["Samsung Smart Book Cover S9 FE", "Spigen Rugged Armor Pro S9 FE", "Dexnor Keyboard S9 FE", "JETech S9 FE", "Fintie S9 FE"]],
  ["t", "top-ranking", "fundas-samsung-tab", "mejores-fundas-samsung-galaxy-tab-s10-plus-y-ultra", "mejores fundas samsung tab s10 plus ultra", "Mejores Fundas Galaxy Tab S10+ y S10 Ultra", ["Samsung Book Cover Keyboard S10+", "Spigen Tough Armor Pro S10 Ultra", "Samsung Smart Book Cover", "Dexnor Floating Keyboard", "Supcase UB Pro"]],
  ["t", "top-ranking", "fundas-samsung-tab", "mejores-fundas-samsung-galaxy-tab-s9", "mejores fundas samsung galaxy tab s9", "Mejores Fundas Samsung Galaxy Tab S9 de 11", ["Samsung Smart Book Cover S9", "Spigen Rugged Armor Pro S9", "Samsung Book Cover Keyboard Slim", "ESR Rebound S9", "Supcase UB Pro S9"]],
  ["t", "top-ranking", "fundas-samsung-tab", "mejores-fundas-samsung-galaxy-tab-s9-fe-plus", "mejores fundas samsung tab s9 fe plus", "Mejores Fundas Galaxy Tab S9 FE+ de 12.4", ["Samsung Smart Book Cover S9 FE+", "Spigen Rugged Armor Pro S9 FE+", "Fintie Multi-Angle S9 FE+", "Poetic Revolution S9 FE+", "JETech S9 FE+"]],
  ["t", "top-ranking", "fundas-samsung-tab", "mejores-fundas-samsung-galaxy-tab-s6-lite", "mejores fundas samsung tab s6 lite", "Mejores Fundas Galaxy Tab S6 Lite (10.4)", ["JETech Tab S6 Lite", "Spigen Rugged Armor Pro S6 Lite", "Fintie Portalápiz S6 Lite", "Samsung Book Cover S6 Lite", "Poetic TurtleSkin"]],
  ["t", "single-product", "fundas-samsung-tab", "samsung-book-cover-keyboard-slim-analisis", "samsung book cover keyboard slim opiniones", "Samsung Book Cover Keyboard Slim: Análisis Real", ["Samsung Book Cover Keyboard Slim", "Samsung Book Cover Keyboard AI", "Dexnor Keyboard", "Logitech Keys-To-Go 2"]],
  ["t", "single-product", "fundas-samsung-tab", "samsung-smart-book-cover-origami-analisis", "samsung smart book cover origami opiniones", "Samsung Smart Book Cover Origami: Análisis y Uso", ["Samsung Smart Book Cover", "Samsung Outdoor Cover", "Spigen Rugged Armor Pro", "ESR Rebound"]],
  ["t", "single-product", "fundas-samsung-tab", "dexnor-teclado-magnetico-samsung-tab-analisis", "dexnor teclado samsung tab opiniones", "Dexnor Teclado Flotante Galaxy Tab: Análisis", ["Dexnor Floating Keyboard", "Samsung Book Cover Keyboard", "Nillkin Bumper Combo", "Doqo Keyboard"]],
  ["t", "single-product", "fundas-samsung-tab", "spigen-tough-armor-pro-samsung-tab-analisis", "spigen tough armor pro galaxy tab", "Spigen Tough Armor Pro Galaxy Tab: Análisis", ["Spigen Tough Armor Pro", "Spigen Rugged Armor Pro", "Supcase UB Pro", "Poetic Revolution"]],
  ["t", "product-type", "fundas-samsung-tab", "mejores-fundas-samsung-galaxy-tab-a9", "mejores fundas samsung tab a9 8.7", "Mejores Fundas Compactas Galaxy Tab A9 (8.7)", ["Fintie Slim Tab A9", "MoKo Folio Tab A9", "Poetic TurtleSkin Tab A9", "JETech Tab A9", "ProCase Tab A9"]],
  ["t", "product-type", "fundas-samsung-tab", "fundas-con-teclado-samsung-galaxy-tab", "mejores fundas con teclado samsung tab", "Mejores Fundas con Teclado para Samsung Tab", ["Samsung Book Cover Keyboard", "Dexnor Floating Keyboard", "Samsung Keyboard Slim", "Fintie Keyboard Case", "Logitech Pebble Keys 2"]],
  ["t", "vs-comparison", "fundas-samsung-tab", "samsung-book-cover-keyboard-vs-dexnor", "samsung book cover keyboard vs dexnor", "Samsung Book Cover Keyboard vs Dexnor: Duelo", ["Samsung Book Cover Keyboard", "Dexnor Floating Keyboard", "Samsung Keyboard Slim", "Nillkin Bumper Combo"]],
  ["t", "vs-comparison", "fundas-samsung-tab", "spigen-rugged-armor-vs-supcase-ub-pro", "spigen rugged armor vs supcase ub pro", "Spigen Rugged Armor Pro vs Supcase UB Pro", ["Spigen Rugged Armor Pro", "Supcase Unicorn Beetle Pro", "Spigen Tough Armor Pro", "Poetic Revolution"]],
  ["t", "brand", "fundas-samsung-tab", "mejores-fundas-spigen-tablets-comparativa", "fundas spigen tablet opiniones gamas", "Mejores Fundas Spigen para Tablet: Guía de Gamas", ["Spigen Rugged Armor Pro", "Spigen Tough Armor Pro", "Spigen Ultra Hybrid Pro", "Spigen Glas.tR EZ Fit"]],
  ["i", null, "fundas-samsung-tab", "como-saber-modelo-exacto-samsung-galaxy-tab", "como saber modelo samsung galaxy tab", "Cómo Saber tu Modelo Exacto de Samsung Tab (SM-X)", ["Spigen Rugged Armor Pro", "JETech Folio"]],
  ["i", null, "fundas-samsung-tab", "le-queda-funda-tab-s9-plus-a-tab-s10-plus", "funda tab s9 plus sirve tab s10 plus", "¿Sirve la Funda de Tab S9+ en la Nueva Tab S10+?", ["Samsung Smart Book Cover S10+", "Spigen Tough Armor Pro"]],
  ["i", null, "fundas-samsung-tab", "sirve-funda-galaxy-tab-s9-para-tab-s9-fe", "funda tab s9 sirve para tab s9 fe", "¿Sirve la Funda de Galaxy Tab S9 para Tab S9 FE?", ["Spigen Rugged Armor Pro S9 FE", "Samsung Smart Book Cover"]],
  ["i", null, "fundas-samsung-tab", "fundas-galaxy-tab-s6-lite-ediciones-iguales", "funda tab s6 lite ediciones iguales", "¿Son Iguales las Fundas de Tab S6 Lite por Año?", ["JETech Tab S6 Lite", "Fintie Tab S6 Lite"]],
  ["i", null, "fundas-samsung-tab", "es-compatible-funda-tab-a8-con-tab-a9-plus", "funda tab a8 sirve para tab a9 plus", "¿Sirve la Funda de Tab A8 en la Tab A9+ (11)?", ["JETech Tab A9+", "Spigen Rugged Armor Pro A9+"]],
  ["i", null, "fundas-samsung-tab", "sirve-funda-tab-s9-ultra-en-tab-s10-ultra", "funda tab s9 ultra sirve tab s10 ultra", "Compatibilidad Funda Tab S9 Ultra vs S10 Ultra", ["Spigen Tough Armor Pro Ultra", "Samsung Book Cover"]],
  ["i", null, "fundas-samsung-tab", "funda-tab-s7-fe-y-s8-plus-en-tab-s9-fe-plus", "funda tab s8 plus sirve tab s9 fe plus", "¿Le Queda la Funda de Tab S8+ a la Tab S9 FE+?", ["Samsung Smart Book Cover S9 FE+", "Fintie S9 FE+"]],
  ["i", null, "fundas-samsung-tab", "imanes-funda-interfieren-con-s-pen-samsung", "imanes funda afectan s pen samsung", "¿Los Imanes de la Funda Afectan al S Pen Samsung?", ["Samsung Smart Book Cover", "Spigen Rugged Armor Pro"]],
  ["i", null, "fundas-samsung-tab", "que-tablets-samsung-son-compatibles-con-s-pen", "que samsung tab tiene s pen", "Qué Samsung Galaxy Tab Soportan S Pen (y Tab A9+)", ["Staedtler Noris Digital", "Samsung S Pen Oficial"]],
  ["i", null, "fundas-samsung-tab", "comparten-funda-tab-a7-lite-y-tab-a9", "funda tab a7 lite sirve tab a9", "¿Comparten Funda Galaxy Tab A7 Lite y Tab A9?", ["Fintie Tab A9", "Poetic TurtleSkin"]],
  ["i", null, "fundas-samsung-tab", "proteger-s-pen-trasero-no-perderlo-mochila", "como no perder s pen samsung tab", "Cómo Evitar Perder el S Pen Trasero en tu Mochila", ["Spigen Rugged Armor Pro", "Samsung Smart Book Cover"]],
  ["i", null, "fundas-samsung-tab", "diferencia-pines-pogo-teclados-samsung-tab", "pines pogo teclados samsung tab", "Pines Pogo Samsung Tab: Qué Teclados Son Iguales", ["Samsung Book Cover Keyboard", "Dexnor Keyboard"]],
  ["i", null, "fundas-samsung-tab", "protector-huella-pantalla-galaxy-tab-s9-s10", "cristal templado huella galaxy tab s9", "Cristal Templado y Huella en Galaxy Tab S9 y S10", ["Spigen Glas.tR EZ Fit", "Samsung Anti-Reflecting"]],
  ["i", null, "fundas-samsung-tab", "medidas-samsung-galaxy-tab-tabla-milimetros", "medidas samsung galaxy tab milimetros", "Tabla de Medidas Samsung Galaxy Tab en Milímetros", ["Tomtoc Sleeve 11", "Tomtoc Sleeve 13"]],
  ["i", null, "fundas-samsung-tab", "usar-samsung-dex-con-funda-teclado-bluetooth", "samsung dex con teclado bluetooth", "Cómo Configurar Samsung DeX con Funda Teclado", ["Dexnor Floating Keyboard", "Logitech Keys-To-Go 2"]],

  // =========================================================================
  // CLUSTER 3: fundas-xiaomi-pad (15 trans: 5 top, 5 single, 2 type, 2 vs, 1 brand | 15 info)
  // =========================================================================
  ["t", "top-ranking", "fundas-xiaomi-pad", "mejores-fundas-xiaomi-pad-7-y-7-pro", "mejores fundas xiaomi pad 7 pro", "Mejores Fundas Xiaomi Pad 7 y Pad 7 Pro (11.2)", ["Xiaomi Pad 7 Cover Oficial", "Xiaomi Pad 7 Keyboard", "Nillkin Bumper Pad 7", "Dux Ducis Domo Pad 7", "MoKo Trifold Pad 7"]],
  ["t", "top-ranking", "fundas-xiaomi-pad", "mejores-fundas-redmi-pad-pro-y-redmi-pad-se", "mejores fundas redmi pad pro y se", "Mejores Fundas Redmi Pad Pro (12.1) y Pad SE (11)", ["Redmi Pad Pro Keyboard", "JETech Redmi Pad SE", "Fintie Redmi Pad Pro", "Dux Ducis Redmi Pad", "ProCase Redmi Pad SE"]],
  ["t", "top-ranking", "fundas-xiaomi-pad", "mejores-fundas-xiaomi-pad-6", "mejores fundas xiaomi pad 6", "Mejores Fundas Xiaomi Pad 6 de 11 en Amazon", ["Nillkin Bumper Combo Pad 6", "Xiaomi Pad 6 Keyboard", "Dux Ducis Domo Pad 6", "MoKo Trifold Pad 6", "JETech Pad 6"]],
  ["t", "top-ranking", "fundas-xiaomi-pad", "mejores-fundas-xiaomi-pad-6s-pro-y-redmi-pad-se-8-7", "mejores fundas xiaomi pad 6s pro", "Mejores Fundas Xiaomi Pad 6S Pro y Redmi SE 8.7", ["Xiaomi Pad 6S Pro Keyboard", "Dux Ducis Pad 6S Pro", "Fintie Redmi Pad SE 8.7", "MoKo Redmi Pad SE 8.7", "ProCase 6S Pro"]],
  ["t", "top-ranking", "fundas-xiaomi-pad", "mejores-fundas-con-teclado-xiaomi-y-redmi-pad", "mejores fundas teclado xiaomi pad", "Mejores Fundas con Teclado para Xiaomi y Redmi", ["Xiaomi Pad 7 Keyboard", "Xiaomi Pad 6 Keyboard", "Nillkin Bumper Combo", "Redmi Pad Pro Keyboard", "Logitech Keys-To-Go 2"]],
  ["t", "single-product", "fundas-xiaomi-pad", "xiaomi-pad-7-keyboard-oficial-analisis", "xiaomi pad 7 keyboard opiniones", "Xiaomi Pad 7 Keyboard Oficial: Análisis y Teclas", ["Xiaomi Pad 7 Keyboard", "Xiaomi Focus Keyboard", "Nillkin Bumper Combo", "Logitech Pebble Keys 2"]],
  ["t", "single-product", "fundas-xiaomi-pad", "nillkin-bumper-combo-keyboard-analisis", "nillkin bumper combo keyboard opiniones", "Nillkin Bumper Combo Keyboard: Análisis Completo", ["Nillkin Bumper Combo", "Xiaomi Pad 6 Keyboard", "Dexnor Keyboard", "ESR Rebound Keyboard"]],
  ["t", "single-product", "fundas-xiaomi-pad", "dux-ducis-domo-series-xiaomi-pad-analisis", "dux ducis domo xiaomi pad opiniones", "Dux Ducis Domo para Xiaomi Pad: Análisis Real", ["Dux Ducis Domo", "Dux Ducis Toby", "Nillkin Bumper", "JETech Trifold"]],
  ["t", "single-product", "fundas-xiaomi-pad", "redmi-pad-pro-keyboard-oficial-analisis", "redmi pad pro keyboard opiniones", "Redmi Pad Pro Keyboard Oficial: ¿Vale la Pena?", ["Redmi Pad Pro Keyboard", "POCO Pad Keyboard", "Logitech Keys-To-Go 2", "Dux Ducis Keyboard"]],
  ["t", "single-product", "fundas-xiaomi-pad", "poetic-turtleskin-antigolpes-tablets-android", "poetic turtleskin tablet opiniones", "Poetic TurtleSkin: Análisis de Funda Antigolpes", ["Poetic TurtleSkin", "Poetic Revolution", "Supcase UB Pro", "SEYMAC Rugged"]],
  ["t", "product-type", "fundas-xiaomi-pad", "fundas-infantiles-antigolpes-eva-con-asa-tablets", "fundas infantiles antigolpes tablet eva", "Mejores Fundas Infantiles EVA con Asa (Niños)", ["MoKo Kids EVA Case", "ProCase Kids Handle", "Poetic TurtleSkin", "Fintie Kids EVA", "SEYMAC Kids"]],
  ["t", "product-type", "fundas-xiaomi-pad", "fundas-rugerizadas-correa-mano-360-trabajo", "funda tablet correa mano 360 trabajo", "Fundas Rugerizadas con Correa 360° y Bandolera", ["SEYMAC Rugged 360", "Supcase UB Pro", "OtterBox Defender", "ProCase Heavy Duty", "Poetic Revolution"]],
  ["t", "vs-comparison", "fundas-xiaomi-pad", "xiaomi-keyboard-oficial-vs-nillkin-bumper-combo", "xiaomi keyboard vs nillkin bumper", "Xiaomi Keyboard Oficial vs Nillkin Bumper Combo", ["Xiaomi Pad 6/7 Keyboard", "Nillkin Bumper Combo", "Logitech Keys-To-Go 2", "Dexnor Keyboard"]],
  ["t", "vs-comparison", "fundas-xiaomi-pad", "funda-trasera-acrilica-vs-tpu-xiaomi-pad", "funda acrilica transparente vs tpu", "Trasera Acrílica vs TPU Flexible en Xiaomi Pad", ["Dux Ducis Toby", "Dux Ducis Domo", "JETech Transparente", "Nillkin Bumper"]],
  ["t", "brand", "fundas-xiaomi-pad", "mejores-fundas-otterbox-y-supcase-comparativa", "otterbox vs supcase fundas tablet", "OtterBox y Supcase: Guías de Protección Extrema", ["OtterBox Defender", "OtterBox Symmetry 360", "Supcase Unicorn Beetle Pro", "Supcase UB Pro Kids"]],
  ["i", null, "fundas-xiaomi-pad", "como-diferenciar-xiaomi-pad-5-6-7-y-redmi-pad", "diferenciar xiaomi pad 5 6 7 redmi", "Cómo Diferenciar Xiaomi Pad 5, 6, 7 y Redmi Pad", ["Xiaomi Pad 7 Cover", "Dux Ducis Domo"]],
  ["i", null, "fundas-xiaomi-pad", "sirve-funda-xiaomi-pad-6-para-xiaomi-pad-7", "funda xiaomi pad 6 sirve pad 7", "¿Sirve la Funda de Xiaomi Pad 6 para la Pad 7?", ["Xiaomi Pad 7 Cover", "Nillkin Bumper Pad 7"]],
  ["i", null, "fundas-xiaomi-pad", "comparten-funda-redmi-pad-pro-y-poco-pad", "funda redmi pad pro sirve poco pad", "¿Comparten Funda Redmi Pad Pro y POCO Pad 12.1?", ["Redmi Pad Pro Keyboard", "Fintie Redmi Pad Pro"]],
  ["i", null, "fundas-xiaomi-pad", "es-compatible-funda-redmi-pad-con-redmi-pad-se", "funda redmi pad sirve redmi pad se", "¿Sirve la Funda de Redmi Pad en Redmi Pad SE?", ["JETech Redmi Pad SE", "ProCase Redmi Pad SE"]],
  ["i", null, "fundas-xiaomi-pad", "diferencia-formato-pantalla-3-2-vs-16-10-fundas", "formato 3 2 vs 16 10 tablets fundas", "Formato 3:2 vs 16:10 en Tablets y Cómo Afecta", ["Tomtoc Sleeve 12", "Xiaomi Pad 7 Cover"]],
  ["i", null, "fundas-xiaomi-pad", "compatibilidad-xiaomi-focus-pen-y-smart-pen-2", "xiaomi focus pen vs smart pen 2", "Compatibilidad Xiaomi Focus Pen y Smart Pen 2", ["Xiaomi Focus Pen", "Xiaomi Smart Pen 2"]],
  ["i", null, "fundas-xiaomi-pad", "sirve-funda-xiaomi-pad-5-en-xiaomi-pad-6", "funda xiaomi pad 5 sirve pad 6", "¿Le Queda la Funda de Xiaomi Pad 5 a la Pad 6?", ["Nillkin Bumper Pad 6", "Dux Ducis Domo Pad 6"]],
  ["i", null, "fundas-xiaomi-pad", "proteger-modulo-camara-xiaomi-pad-6-y-7", "proteger camara xiaomi pad 6 7", "Cómo Proteger la Isla de Cámara en Xiaomi Pad", ["Nillkin CamShield", "Ibywind Protector Cámara"]],
  ["i", null, "fundas-xiaomi-pad", "que-significa-certificacion-militar-mil-std-810h", "que significa mil std 810h fundas", "Qué Significa Realmente MIL-STD-810H en Fundas", ["Supcase UB Pro", "OtterBox Defender"]],
  ["i", null, "fundas-xiaomi-pad", "tpu-vs-policarbonato-vs-goma-eva-materiales", "tpu vs policarbonato vs goma eva", "TPU vs Policarbonato vs EVA: Qué Protege Más", ["Spigen Rugged Armor Pro", "MoKo Kids EVA"]],
  ["i", null, "fundas-xiaomi-pad", "por-que-funda-nueva-huele-quimico-quitar-olor", "quitar olor funda tablet nueva", "Cómo Quitar el Olor a Químico de una Funda Nueva", ["Dux Ducis Domo", "Fintie Folio"]],
  ["i", null, "fundas-xiaomi-pad", "funda-barata-mancha-aluminio-tablet-solucion", "funda mancha aluminio tablet", "Por Qué Algunas Fundas Manchan el Aluminio", ["Apple Smart Folio", "Tomtoc Sleeve"]],
  ["i", null, "fundas-xiaomi-pad", "auto-reposo-no-funciona-xiaomi-pad-activar", "auto reposo funda no funciona xiaomi", "Por Qué No Funciona el Auto-Reposo en Xiaomi Pad", ["Xiaomi Pad 7 Cover", "Dux Ducis Domo"]],
  ["i", null, "fundas-xiaomi-pad", "elegir-funda-xiaomi-pad-6s-pro-vs-redmi-pad-pro", "diferencia xiaomi pad 6s pro redmi pro", "Xiaomi Pad 6S Pro vs Redmi Pad Pro: Chasis", ["Xiaomi Pad 6S Pro Keyboard", "Redmi Pad Pro Keyboard"]],
  ["i", null, "fundas-xiaomi-pad", "evitar-rayar-pantalla-con-tapa-teclado-mochila", "teclado raya pantalla tablet", "Cómo Evitar que las Teclas Marquen la Pantalla", ["Paño Microfibra Delgado", "Tomtoc Sleeve"]],

  // =========================================================================
  // CLUSTER 4: fundas-lenovo-huawei (15 trans: 5 top, 4 single, 3 type, 1 vs, 2 brand | 15 info)
  // =========================================================================
  ["t", "top-ranking", "fundas-lenovo-huawei", "mejores-fundas-lenovo-tab-m11", "mejores fundas lenovo tab m11", "Mejores Fundas Lenovo Tab M11 (TB330FU)", ["Lenovo Folio M11 Oficial", "Fintie Slim M11", "MoKo Folio M11", "SEYMAC Rugged M11", "ProCase M11"]],
  ["t", "top-ranking", "fundas-lenovo-huawei", "mejores-fundas-huawei-matepad-11-5-papermatte", "mejores fundas huawei matepad 11.5 papermatte", "Mejores Fundas Huawei MatePad 11.5 y 11.5S", ["Huawei Smart Magnetic Keyboard", "Dux Ducis MatePad 11.5S", "MoKo Folio MatePad 11.5", "Tomtoc Sleeve 11.5", "Fintie MatePad 11.5"]],
  ["t", "top-ranking", "fundas-lenovo-huawei", "mejores-fundas-lenovo-tab-p12", "mejores fundas lenovo tab p12", "Mejores Fundas Lenovo Tab P12 (12.7 TB370FU)", ["Lenovo Tab P12 Keyboard Pack", "Fintie Folio P12", "MoKo Slim P12", "ProCase P12", "Tomtoc Sleeve 13"]],
  ["t", "top-ranking", "fundas-lenovo-huawei", "mejores-fundas-lenovo-tab-plus-y-m10-plus", "mejores fundas lenovo tab plus m10", "Mejores Fundas Lenovo Tab Plus y M10 Plus 3 Gen", ["Lenovo Tab Plus Sleeve", "Fintie M10 Plus 3 Gen", "ProCase M10 Plus", "MoKo Kids M10 Plus", "Dux Ducis M10 Plus"]],
  ["t", "top-ranking", "fundas-lenovo-huawei", "mejores-fundas-huawei-matepad-se-11", "mejores fundas huawei matepad se 11", "Mejores Fundas Huawei MatePad SE 11 (AGS6)", ["Dux Ducis MatePad SE 11", "MoKo Trifold SE 11", "ProCase SE 11", "Fintie Folio SE 11", "Funda EVA SE 11"]],
  ["t", "single-product", "fundas-lenovo-huawei", "seymac-stock-rugged-360-analisis", "seymac funda tablet 360 opiniones", "SEYMAC Rugged 360 con Correa: Análisis de Uso", ["SEYMAC Rugged 360", "Supcase UB Pro", "ProCase Heavy Duty", "Poetic Revolution"]],
  ["t", "single-product", "fundas-lenovo-huawei", "huawei-smart-magnetic-keyboard-nearlink-analisis", "huawei smart magnetic keyboard nearlink", "Huawei Smart Magnetic Keyboard NearLink: Análisis", ["Huawei Smart Magnetic Keyboard", "Huawei Glide Keyboard", "Logitech Keys-To-Go 2", "Dux Ducis Keyboard"]],
  ["t", "single-product", "fundas-lenovo-huawei", "lenovo-tab-p12-keyboard-pack-analisis", "lenovo tab p12 keyboard pack opiniones", "Lenovo Tab P12 Keyboard Pack: Análisis Completo", ["Lenovo Tab P12 Keyboard Pack", "Logitech Keys-To-Go 2", "Fintie Folio P12", "MoKo Slim P12"]],
  ["t", "single-product", "fundas-lenovo-huawei", "procase-smart-case-heavy-duty-analisis", "procase funda tablet opiniones", "ProCase Smart & Heavy Duty: Análisis Real", ["ProCase Smart Case", "ProCase Heavy Duty", "Fintie Folio", "MoKo Slim"]],
  ["t", "product-type", "fundas-lenovo-huawei", "fundas-origami-plegables-vertical-horizontal", "fundas origami tablet vertical horizontal", "Mejores Fundas Origami Vertical y Horizontal", ["MOFT Dynamic Folio", "Pitaka MagEZ Folio 2", "ESR Rebound 360", "Samsung Smart Book Cover", "Fintie Origami"]],
  ["t", "product-type", "fundas-lenovo-huawei", "fundas-con-soporte-lapiz-integrado-tablets", "fundas tablet con portalapiz integrado", "Mejores Fundas con Portalápiz Integrado Seguro", ["Spigen Rugged Armor Pro", "Zugu Case", "Dux Ducis Domo", "Fintie Portalápiz", "ESR Rebound"]],
  ["t", "product-type", "fundas-lenovo-huawei", "mejores-fundas-economicas-menos-de-20-euros", "mejores fundas tablet menos de 20 euros", "Mejores Fundas de Tablet por Menos de 20 €", ["JETech Trifold", "CoBak Smart Cover", "MoKo Slim Folio", "Fintie Classic", "ProCase Smart Case"]],
  ["t", "vs-comparison", "fundas-lenovo-huawei", "moko-vs-fintie-fundas-tablets-comparativa", "moko vs fintie fundas opiniones", "MoKo vs Fintie: Comparativa de Fundas en Amazon", ["MoKo Slim Folio", "Fintie Multi-Angle", "ProCase Smart Case", "JETech Trifold"]],
  ["t", "brand", "fundas-lenovo-huawei", "mejores-fundas-moko-y-fintie-guia-marca", "fintie moko fundas tablet kindle", "MoKo y Fintie: Guía de sus Mejores Líneas", ["Fintie Stand Case", "Fintie Origami", "MoKo Clear Case", "MoKo Kids EVA", "MoKo Padded Sleeve"]],
  ["t", "brand", "fundas-lenovo-huawei", "mejores-fundas-jetech-guia-calidad-precio", "jetech fundas opiniones calidad precio", "Fundas JETech: Análisis de Toda su Gama Amazon", ["JETech Trifold", "JETech Giratoria 360", "JETech Transparente", "JETech Cristal Templado"]],
  ["i", null, "fundas-lenovo-huawei", "como-identificar-modelo-lenovo-tab-codigo-tb", "como saber modelo lenovo tab tb", "Cómo Identificar tu Lenovo Tab por Código TB", ["Fintie Tab M11", "ProCase M10 Plus"]],
  ["i", null, "fundas-lenovo-huawei", "sirve-funda-lenovo-m10-plus-en-tab-m11", "funda lenovo m10 plus sirve m11", "¿Sirve la Funda de Lenovo M10 Plus en Tab M11?", ["Fintie Tab M11", "MoKo Tab M11"]],
  ["i", null, "fundas-lenovo-huawei", "diferencia-lenovo-tab-p12-vs-p12-pro-fundas", "diferencia lenovo tab p12 y p12 pro", "Lenovo Tab P12 vs P12 Pro: No Confundas la Funda", ["Fintie Tab P12", "Lenovo Keyboard Pack"]],
  ["i", null, "fundas-lenovo-huawei", "identificar-huawei-matepad-11-5-vs-11-5s", "diferencia matepad 11.5 y 11.5s", "Huawei MatePad 11.5 vs 11.5S: Diferencias Clave", ["Huawei Smart Magnetic Keyboard", "Dux Ducis 11.5S"]],
  ["i", null, "fundas-lenovo-huawei", "poner-protector-en-pantalla-papermatte-huawei", "protector pantalla huawei papermatte", "¿Conviene Poner Protector a la Pantalla PaperMatte?", ["MoKo Sleeve Acolchada", "Paño Microfibra"]],
  ["i", null, "fundas-lenovo-huawei", "como-medir-tablet-pulgadas-y-milimetros", "como medir una tablet en pulgadas", "Cómo Medir tu Tablet en Pulgadas y Milímetros", ["Tomtoc Sleeve 11", "MoKo Sleeve 12"]],
  ["i", null, "fundas-lenovo-huawei", "por-que-evitar-fundas-universales-tablet", "fundas universales tablet valen la pena", "Por Qué Evitar Fundas Universales con Pinzas", ["JETech Trifold", "Fintie Folio"]],
  ["i", null, "fundas-lenovo-huawei", "compatibilidad-funda-lenovo-tab-m11-y-k11", "funda lenovo tab m11 sirve k11", "¿Comparten Funda Lenovo Tab M11 y Tab K11?", ["Fintie Tab M11", "SEYMAC M11"]],
  ["i", null, "fundas-lenovo-huawei", "elegir-funda-lenovo-tab-plus-altavoces-jbl", "funda lenovo tab plus altavoces jbl", "Por Qué Lenovo Tab Plus Necesita Funda Especial", ["Lenovo Tab Plus Sleeve", "MoKo Sleeve 11.5"]],
  ["i", null, "fundas-lenovo-huawei", "compatibilidad-huawei-m-pencil-3-nearlink", "huawei m pencil 3 compatibilidad", "Compatibilidad del Huawei M-Pencil 3 NearLink", ["Huawei M-Pencil 3", "Huawei Smart Keyboard"]],
  ["i", null, "fundas-lenovo-huawei", "diferencia-matepad-se-10-4-y-se-11-fundas", "funda matepad se 10.4 sirve se 11", "MatePad SE 10.4 vs SE 11: ¿Comparten Funda?", ["Dux Ducis MatePad SE 11", "MoKo SE 11"]],
  ["i", null, "fundas-lenovo-huawei", "como-limpiar-funda-cuero-vegano-pu-y-tela", "como limpiar funda cuero sintetico tela", "Cómo Limpiar Fundas de Tela, Alcántara y Cuero PU", ["Paño Microfibra", "Fintie Folio"]],
  ["i", null, "fundas-lenovo-huawei", "compatibilidad-lenovo-tab-pen-plus-y-usi", "lenovo tab pen plus compatibilidad", "Lenovo Tab Pen Plus vs Precision Pen 2 y USI", ["Lenovo Tab Pen Plus", "Metapen M2"]],
  ["i", null, "fundas-lenovo-huawei", "como-evitar-funda-presione-botones-volumen", "funda aprieta botones volumen tablet", "Qué Hacer si tu Funda Pulsa Sola los Botones", ["ProCase Smart Case", "Spigen Rugged Armor Pro"]],
  ["i", null, "fundas-lenovo-huawei", "cuidar-bisagra-funda-giratoria-360-grados", "funda giratoria 360 tablet cuidados", "Cómo Cuidar una Funda Giratoria 360° sin Holgura", ["JETech Giratoria 360", "Fintie Giratoria 360"]],

  // =========================================================================
  // CLUSTER 5: fundas-kindle (15 trans: 5 top, 5 single, 2 type, 2 vs, 1 brand | 15 info)
  // =========================================================================
  ["t", "top-ranking", "fundas-kindle", "mejores-fundas-kindle-paperwhite-12-generacion-y-colorsoft", "mejores fundas kindle paperwhite 12 generacion", "Mejores Fundas Kindle Paperwhite 12 y Colorsoft", ["Amazon Oficial Tela/Cuero 12 Gen", "CoBak Smart Cover 7", "Fintie Stand Case 12 Gen", "MoKo Clear Case 7", "Ayotu Slim 7"]],
  ["t", "top-ranking", "fundas-kindle", "mejores-fundas-kindle-basico-11-generacion", "mejores fundas kindle basico 11 generacion", "Mejores Fundas Kindle Básico 11 Gen (6)", ["Amazon Oficial Tela 6", "CoBak Smart Cover 6", "MoKo Clear Case Matcha", "Fintie Stand Case 6", "Ayotu Slim 6"]],
  ["t", "top-ranking", "fundas-kindle", "mejores-fundas-kindle-scribe", "mejores fundas kindle scribe", "Mejores Fundas Kindle Scribe (10.2) en Amazon", ["Amazon Oficial Folio Scribe", "CoBak Folio Scribe", "Fintie Slim Scribe", "MoKo Sleeve 10.2", "Ayotu Scribe"]],
  ["t", "top-ranking", "fundas-kindle", "mejores-fundas-kindle-paperwhite-11-generacion", "mejores fundas kindle paperwhite 11 generacion", "Mejores Fundas Kindle Paperwhite 11 Gen (6.8)", ["CoBak Smart Cover 6.8", "Fintie Origami 6.8", "Amazon Oficial Cuero 6.8", "MoKo Clear Case 6.8", "Ayotu Slim 6.8"]],
  ["t", "top-ranking", "fundas-kindle", "mejores-fundas-kindle-oasis", "mejores fundas kindle oasis", "Mejores Fundas Kindle Oasis (9 y 10 Gen, 7)", ["Amazon Oficial Oasis", "Ayotu Cuero Oasis", "Fintie Stand Case Oasis", "MoKo Clear Case Oasis", "CoBak Oasis"]],
  ["t", "single-product", "fundas-kindle", "funda-oficial-amazon-kindle-paperwhite-analisis", "funda oficial amazon kindle opiniones", "Funda Oficial Amazon Kindle: Tela vs Cuero", ["Amazon Oficial Tela", "Amazon Oficial Cuero Vegetal", "Amazon Oficial Cuero Premium", "CoBak Smart Cover"]],
  ["t", "single-product", "fundas-kindle", "cobak-funda-magnetica-kindle-analisis", "cobak funda kindle opiniones", "CoBak Funda Magnética Kindle: Análisis Real", ["CoBak Smart Cover", "CoBak Clear Case", "Fintie Stand Case", "MoKo Slim"]],
  ["t", "single-product", "fundas-kindle", "fintie-stand-case-correa-mano-kindle-analisis", "fintie stand case kindle opiniones", "Fintie Stand Case con Correa Kindle: Análisis", ["Fintie Stand Case", "Fintie Origami Case", "CoBak Smart Cover", "Ayotu Case"]],
  ["t", "single-product", "fundas-kindle", "syukuyu-rf-pasapaginas-remoto-kindle-kobo", "syukuyu pasapaginas kindle opiniones", "SYUKUYU RF Pasapáginas Kindle y Kobo: Análisis", ["SYUKUYU RF Page Turner", "DATAFY Page Turner", "Lamicall Gooseneck", "Strapsicle"]],
  ["t", "single-product", "fundas-kindle", "strapsicle-correas-lectura-kindle-kobo", "strapsicle kindle opiniones", "Strapsicle Correas para Kindle y Kobo: Análisis", ["Strapsicle", "MoKo Hand Strap", "PopSockets Grip", "Fintie Stand Case"]],
  ["t", "product-type", "fundas-kindle", "fundas-transparentes-clear-case-kindle-kobo-stickers", "funda transparente kindle stickers", "Mejores Fundas Clear Case para Kindle y Kobo", ["MoKo Clear Case", "CoBak Clear Case", "TUDIA SKN Clear", "JETech Clear Case", "Strapsicle"]],
  ["t", "product-type", "fundas-kindle", "correas-mano-y-grips-leer-kindle-una-mano", "correa mano grip leer kindle", "Mejores Correas de Mano y Grips para Kindle", ["Strapsicle", "MoKo Correa Elástica", "PopSockets MagSafe", "Fintie Stand Case", "CoBak Hand Strap"]],
  ["t", "vs-comparison", "fundas-kindle", "funda-oficial-amazon-kindle-vs-cobak-moko", "funda oficial kindle vs cobak", "Funda Oficial Kindle vs CoBak y MoKo: Comparativa", ["Amazon Oficial Tela/Cuero", "CoBak Smart Cover", "MoKo Slim Shell", "Fintie Stand Case"]],
  ["t", "vs-comparison", "fundas-kindle", "clear-case-mas-sleeve-vs-funda-con-tapa-kindle", "clear case vs funda con tapa kindle", "Clear Case + Sleeve vs Funda con Tapa en Kindle", ["MoKo Clear Case", "MoKo Sleeve Acolchada", "CoBak Smart Cover", "Fintie Stand Case"]],
  ["t", "brand", "fundas-kindle", "mejores-fundas-cobak-y-ayotu-kindle", "cobak ayotu fundas kindle opiniones", "CoBak y Ayotu: Mejores Fundas Ligeras para Kindle", ["CoBak Smart Cover", "CoBak Clear Case", "CoBak Scribe", "Ayotu Tela", "Ayotu Cuero"]],
  ["i", null, "fundas-kindle", "como-saber-que-generacion-de-kindle-tengo", "como saber que kindle tengo", "Cómo Saber Qué Generación de Kindle Tienes", ["CoBak Smart Cover", "Amazon Oficial Tela"]],
  ["i", null, "fundas-kindle", "le-queda-funda-paperwhite-11-al-paperwhite-12", "funda paperwhite 11 sirve paperwhite 12", "¿Le Queda la Funda de Paperwhite 11 al 12?", ["CoBak 12 Gen 7", "Amazon Oficial 12 Gen"]],
  ["i", null, "fundas-kindle", "usan-misma-funda-paperwhite-12-y-colorsoft", "funda paperwhite 12 sirve colorsoft", "¿Usan la Misma Funda Paperwhite 12 y Colorsoft?", ["Amazon Oficial 7", "Fintie 12 Gen"]],
  ["i", null, "fundas-kindle", "sirve-funda-kindle-basico-anterior-en-nuevo-matcha", "funda kindle basico matcha 11 gen", "¿Sirve la Funda del Kindle 11 Gen en el Matcha?", ["MoKo Clear Case 6", "CoBak 6"]],
  ["i", null, "fundas-kindle", "comparten-funda-kindle-scribe-ediciones", "funda kindle scribe ediciones iguales", "¿Comparten Funda Todos los Kindle Scribe 10.2?", ["Amazon Oficial Scribe", "CoBak Scribe"]],
  ["i", null, "fundas-kindle", "necesita-protector-pantalla-kindle-o-kobo", "kindle necesita protector de pantalla", "¿Necesita Protector de Pantalla un Kindle o Kobo?", ["MoKo Sleeve Acolchada", "CoBak Smart Cover"]],
  ["i", null, "fundas-kindle", "hacer-plantillas-inserts-funda-transparente-kindle", "como hacer inserts funda kindle", "Cómo Hacer Plantillas (Inserts) para tu Kindle", ["MoKo Clear Case", "CoBak Clear Case"]],
  ["i", null, "fundas-kindle", "por-que-amarillean-fundas-transparentes-tpu", "por que amarillea funda transparente", "Por Qué Amarillean las Fundas Transparentes TPU", ["TUDIA SKN Clear", "MoKo Clear Case"]],
  ["i", null, "fundas-kindle", "como-funciona-sensor-hall-auto-sleep-wake", "como funciona auto sleep wake kindle", "Cómo Funciona el Auto-Reposo (Sensor Hall) en Kindle", ["CoBak Smart Cover", "Amazon Oficial"]],
  ["i", null, "fundas-kindle", "proteger-pantalla-e-ink-contra-presion-mochila", "como proteger pantalla kindle mochila", "Cómo Proteger la Pantalla E-Ink en tu Mochila", ["MoKo Sleeve Acolchada", "Fintie Stand Case"]],
  ["i", null, "fundas-kindle", "imanes-funda-kindle-scribe-zonas-muertas-lapiz", "imanes funda kindle scribe lapiz", "Por Qué los Imanes Afectan al Lápiz Kindle Scribe", ["Amazon Oficial Scribe", "Staedtler Noris Digital"]],
  ["i", null, "fundas-kindle", "diferencia-kindle-paperwhite-10-vs-11-y-12", "diferencia paperwhite 10 11 12 medidas", "Diferencias de Medidas: Paperwhite 10, 11 y 12", ["CoBak Smart Cover", "Fintie Origami"]],
  ["i", null, "fundas-kindle", "leer-kindle-en-playa-piscina-funda-ipx8", "llevar kindle a la playa arena funda", "Cómo Proteger tu Kindle de la Arena en la Playa", ["Funda Impermeable IPX8", "Amazon Oficial Tela"]],
  ["i", null, "fundas-kindle", "peso-anadido-fundas-kindle-cuero-vs-tela-vs-tpu", "cuanto pesa una funda de kindle", "Cuánto Peso Añade Cada Tipo de Funda al Kindle", ["MoKo Clear Case", "Amazon Oficial Tela"]],
  ["i", null, "fundas-kindle", "pegar-popsocket-en-funda-transparente-kindle", "como poner popsocket en kindle", "Dónde Pegar un PopSocket en tu Kindle sin Dañarlo", ["MoKo Clear Case", "PopSockets MagSafe"]],

  // =========================================================================
  // CLUSTER 6: fundas-kobo-ereaders (15 trans: 3 top, 5 single, 3 type, 2 vs, 2 brand | 15 info)
  // =========================================================================
  ["t", "top-ranking", "fundas-kobo-ereaders", "mejores-fundas-kobo-clara-colour-y-bw", "mejores fundas kobo clara colour bw", "Mejores Fundas Kobo Clara Colour y Clara BW (6)", ["Kobo Clara SleepCover", "TUDIA SKN Clear Clara", "MoKo Clara Colour", "kwmobile Clara", "Fintie Clara"]],
  ["t", "top-ranking", "fundas-kobo-ereaders", "mejores-fundas-kobo-libra-colour", "mejores fundas kobo libra colour", "Mejores Fundas Kobo Libra Colour (7 N428)", ["Kobo Notebook SleepCover", "Kobo Basic SleepCover", "TUDIA SKN FLIP Libra", "Fintie Origami Libra", "kwmobile Libra"]],
  ["t", "top-ranking", "fundas-kobo-ereaders", "mejores-fundas-kobo-libra-2-y-elipsa-2e", "mejores fundas kobo libra 2 elipsa 2e", "Mejores Fundas Kobo Libra 2 y Elipsa 2E", ["Kobo Libra 2 SleepCover", "Kobo Elipsa 2E SleepCover", "TUDIA Clear Libra 2", "MoKo Elipsa 2E", "kwmobile Libra 2"]],
  ["t", "single-product", "fundas-kobo-ereaders", "kobo-libra-colour-notebook-sleepcover-analisis", "kobo libra colour notebook sleepcover", "Kobo Libra Colour Notebook SleepCover: Análisis", ["Kobo Notebook SleepCover", "Kobo SleepCover Estándar", "TUDIA SKN FLIP", "Fintie Origami"]],
  ["t", "single-product", "fundas-kobo-ereaders", "kobo-clara-colour-bw-sleepcover-oficial", "kobo clara colour sleepcover opiniones", "Kobo Clara Colour/BW SleepCover Oficial: Reseña", ["Kobo Clara SleepCover", "Kobo Basic SleepCover", "TUDIA SKN Clear", "MoKo Clara"]],
  ["t", "single-product", "fundas-kobo-ereaders", "tudia-skn-flip-kobo-libra-colour-analisis", "tudia skn flip kobo libra colour", "TUDIA SKN FLIP Kobo Libra Colour: Análisis", ["TUDIA SKN FLIP", "TUDIA SKN Clear", "Kobo SleepCover", "Fintie Libra Colour"]],
  ["t", "single-product", "fundas-kobo-ereaders", "moko-funda-transparente-tpu-kindle-kobo", "moko funda transparente kobo kindle", "MoKo Funda Transparente TPU: Análisis Real", ["MoKo Clear Case", "TUDIA SKN Clear", "CoBak Clear Case", "kwmobile TPU"]],
  ["t", "single-product", "fundas-kobo-ereaders", "kwmobile-funda-ereader-kobo-analisis", "kwmobile funda kobo opiniones", "kwmobile Fundas para Kobo: Análisis Económico", ["kwmobile Kobo Folio", "MoKo Kobo Folio", "Fintie Kobo", "Kobo SleepCover"]],
  ["t", "product-type", "fundas-kobo-ereaders", "fundas-impermeables-ipx8-playa-piscina-tablet-ereader", "funda impermeable ipx8 kindle tablet", "Fundas Impermeables IPX8 para Playa y Bañera", ["MoKo Impermeable IPX8", "JOTO Bolsa Estanca", "Syncwire IPX8", "kwmobile Bolsa Agua", "Fintie Waterproof"]],
  ["t", "product-type", "fundas-kobo-ereaders", "bolsas-sleeves-acolchadas-ereaders-6-7-pulgadas", "funda bolsa acolchada ereader 6 7", "Mejores Bolsas Acolchadas (Sleeves) para eReader", ["MoKo Sleeve 6-7", "Finpac Sleeve eReader", "TiMOVO Sleeve", "kwmobile Neopreno", "Strapsicle Clutch"]],
  ["t", "product-type", "fundas-kobo-ereaders", "mejores-fundas-onyx-boox-palma-y-go-color-7", "mejores fundas onyx boox go color 7", "Mejores Fundas Onyx Boox Palma y Go Color 7", ["Boox Magnetic Case Go Color 7", "TUDIA Boox Palma", "MoKo Boox Sleeve", "kwmobile Boox", "Fintie Boox"]],
  ["t", "vs-comparison", "fundas-kobo-ereaders", "kobo-sleepcover-oficial-vs-tudia-moko", "kobo sleepcover vs tudia moko", "Kobo SleepCover Oficial vs TUDIA y MoKo", ["Kobo SleepCover Oficial", "TUDIA SKN FLIP", "MoKo Clara/Libra", "kwmobile"]],
  ["t", "vs-comparison", "fundas-kobo-ereaders", "kobo-notebook-sleepcover-vs-basic-sleepcover", "kobo notebook sleepcover vs basic", "Kobo Notebook SleepCover vs SleepCover Básica", ["Kobo Notebook SleepCover", "Kobo SleepCover Origami", "Kobo Basic SleepCover", "TUDIA SKN FLIP"]],
  ["t", "brand", "fundas-kobo-ereaders", "mejores-fundas-tudia-ereaders-guia", "tudia fundas kobo kindle opiniones", "Fundas TUDIA para Kobo y Kindle: Guía de Gamas", ["TUDIA SKN FLIP", "TUDIA SKN Clear", "TUDIA Boox Palma", "TUDIA Kindle 7"]],
  ["t", "brand", "fundas-kobo-ereaders", "mejores-fundas-zugu-case-historia-gamas", "zugu case opiniones marca", "Zugu Case: Por Qué es Referente en Protección", ["Zugu Case iPad Pro M4", "Zugu Case iPad Air 11", "Zugu Case iPad 10/A16", "Zugu Case iPad mini"]],
  ["i", null, "fundas-kobo-ereaders", "como-saber-que-modelo-de-kobo-tengo", "como saber que modelo kobo tengo", "Cómo Saber Qué Modelo de Kobo Tienes (Códigos N)", ["Kobo SleepCover", "TUDIA SKN FLIP"]],
  ["i", null, "fundas-kobo-ereaders", "sirve-funda-kobo-libra-2-para-libra-colour", "funda kobo libra 2 sirve libra colour", "¿Sirve la Funda de Kobo Libra 2 en Libra Colour?", ["TUDIA SKN FLIP Libra", "Kobo Notebook SleepCover"]],
  ["i", null, "fundas-kobo-ereaders", "le-queda-funda-kobo-clara-2e-a-clara-bw-colour", "funda kobo clara 2e sirve clara colour", "¿Sirve la Funda de Kobo Clara 2E en BW/Colour?", ["Kobo Clara SleepCover", "TUDIA SKN Clear"]],
  ["i", null, "fundas-kobo-ereaders", "como-funciona-sleepcover-kobo-ahorro-bateria", "kobo sleepcover ahorra bateria", "Cuánto Ahorra de Batería la SleepCover de Kobo", ["Kobo Clara SleepCover", "Kobo Libra SleepCover"]],
  ["i", null, "fundas-kobo-ereaders", "como-limpiar-kobo-sleepcover-plastico-reciclado", "como limpiar funda kobo sleepcover", "Cómo Limpiar la Kobo SleepCover sin Despegarla", ["Kobo SleepCover", "Paño Microfibra"]],
  ["i", null, "fundas-kobo-ereaders", "diferencia-kobo-elipsa-1-vs-elipsa-2e-fundas", "funda kobo elipsa 1 sirve elipsa 2e", "Kobo Elipsa 1 vs Elipsa 2E: ¿Comparten Funda?", ["Kobo Elipsa 2E SleepCover", "MoKo Elipsa 2E"]],
  ["i", null, "fundas-kobo-ereaders", "que-lapices-funcionan-en-kobo-libra-colour", "lapices compatibles kobo libra colour", "Qué Lápices Funcionan en Kobo Libra Colour (MPP)", ["Kobo Stylus 2", "Metapen M2", "Surface Pen"]],
  ["i", null, "fundas-kobo-ereaders", "decorar-kobo-libra-colour-con-stickers-y-tpu", "decorar kobo libra colour stickers", "Cómo Decorar tu Kobo Libra Colour con Stickers", ["TUDIA SKN FLIP", "MoKo Clear Case"]],
  ["i", null, "fundas-kobo-ereaders", "medidas-exactas-todos-los-kobo-milimetros", "medidas kobo clara libra sage", "Tabla de Medidas de Todos los Kobo en Milímetros", ["MoKo Sleeve 6-7", "Kobo SleepCover"]],
  ["i", null, "fundas-kobo-ereaders", "compatibilidad-funda-kobo-sage-y-forma", "funda kobo sage compatible forma", "Kobo Sage vs Kobo Forma: ¿Usan la Misma Funda?", ["Kobo Sage SleepCover", "MoKo Sleeve 8"]],
  ["i", null, "fundas-kobo-ereaders", "pasapaginas-remoto-en-kobo-como-colocar-clip", "pasapaginas remoto en kobo botones", "Cómo Colocar un Pasapáginas en Kobo con Botones", ["SYUKUYU RF Page Turner", "Lamicall Gooseneck"]],
  ["i", null, "fundas-kobo-ereaders", "proteger-pantalla-kaleido-3-color-sin-reflejos", "protector pantalla kobo libra colour", "¿Debes Poner Protector a Kobo Libra Colour?", ["Kobo Notebook SleepCover", "MoKo Sleeve 7"]],
  ["i", null, "fundas-kobo-ereaders", "funda-kobo-libra-h2o-vs-libra-2-diferencias", "funda kobo libra h2o sirve libra 2", "Kobo Libra H2O vs Libra 2: Por Qué No Encajan", ["Kobo Libra 2 SleepCover", "kwmobile Libra 2"]],
  ["i", null, "fundas-kobo-ereaders", "funda-kobo-clara-hd-vs-clara-2e-diferencias", "funda kobo clara hd sirve clara 2e", "Kobo Clara HD vs Clara 2E: Diferencias de Molde", ["Kobo Clara 2E SleepCover", "TUDIA Clear 2E"]],
  ["i", null, "fundas-kobo-ereaders", "guardar-kobo-stylus-2-en-viaje-sin-danar-punta", "guardar kobo stylus 2 punta", "Cómo Transportar el Kobo Stylus 2 sin Dañar Punta", ["Kobo Notebook SleepCover", "Puntas Kobo Stylus 2"]],

  // =========================================================================
  // CLUSTER 7: protectores-y-lapices (15 trans: 3 top, 6 single, 2 type, 2 vs, 2 brand | 15 info)
  // =========================================================================
  ["t", "top-ranking", "protectores-y-lapices", "mejores-protectores-pantalla-textura-papel-ipad-tablets", "mejores protectores textura papel ipad", "Mejores Protectores Textura Papel para iPad", ["Paperlike 2.1", "Bellemond Kent Paper", "ESR Paper-Feel Magnético", "ESR Paper-Feel Adhesivo", "Bersem Matte"]],
  ["t", "top-ranking", "protectores-y-lapices", "mejores-lapices-digitales-ipad-y-tablets-amazon", "mejores lapices digitales ipad amazon", "Mejores Lápices Digitales Alternativos al Pencil", ["Apple Pencil Pro", "Apple Pencil USB-C", "Logitech Crayon USB-C", "Metapen Pencil A8", "ESR Geo Digital Pencil"]],
  ["t", "top-ranking", "protectores-y-lapices", "mejores-cristales-templados-9h-tablets-guia", "mejores cristales templados tablet 9h", "Mejores Cristales Templados 9H para Tablets", ["Spigen Glas.tR EZ Fit", "JETech Cristal Templado", "ESR Armorite", "amFilm OneTouch", "Ibywind Marco Guía"]],
  ["t", "single-product", "protectores-y-lapices", "paperlike-2-1-ipad-analisis-opiniones", "paperlike 2.1 opiniones analisis", "Paperlike 2.1 para iPad: Análisis y Opiniones", ["Paperlike 2.1", "Bellemond Kent Paper", "ESR Paper-Feel Magnético", "Bersem Matte"]],
  ["t", "single-product", "protectores-y-lapices", "bellemond-kent-paper-protector-ipad-analisis", "bellemond kent paper opiniones", "Bellemond Kent Paper Japonés: Análisis Real", ["Bellemond Kent Paper", "Paperlike 2.1", "ESR Paper-Feel", "Bellemond Smooth"]],
  ["t", "single-product", "protectores-y-lapices", "esr-paper-feel-magnetico-desmontable-analisis", "esr paper feel magnetico opiniones", "ESR Paper-Feel Magnético: Quita y Pon en iPad", ["ESR Paper-Feel Magnético", "Paperlike 2.1", "Bellemond Kent Paper", "Spigen EZ Fit"]],
  ["t", "single-product", "protectores-y-lapices", "spigen-glastr-ez-fit-cristal-templado-analisis", "spigen glas tr ez fit tablet", "Spigen Glas.tR EZ Fit: Análisis sin Burbujas", ["Spigen Glas.tR EZ Fit", "JETech Cristal Templado", "ESR Armorite", "amFilm OneTouch"]],
  ["t", "single-product", "protectores-y-lapices", "logitech-crayon-usb-c-ipad-analisis", "logitech crayon usb c opiniones", "Logitech Crayon USB-C para iPad: Análisis Real", ["Logitech Crayon USB-C", "Apple Pencil USB-C", "Metapen Pencil A8", "ESR Geo Digital Pencil"]],
  ["t", "single-product", "protectores-y-lapices", "metapen-pencil-a8-y-m2-analisis-opiniones", "metapen a8 m2 opiniones", "Metapen Pencil A8 y M2: Análisis y Compatibilidad", ["Metapen Pencil A8", "Metapen M2 MPP", "ESR Geo Digital Pencil", "Logitech Crayon"]],
  ["t", "product-type", "protectores-y-lapices", "puntas-repuesto-apple-pencil-y-s-pen", "puntas repuesto apple pencil s pen", "Mejores Puntas de Repuesto Apple Pencil y S Pen", ["Puntas Oficiales Apple", "Puntas Metálicas Precisión", "Puntas S Pen Wacom", "Puntas Paperlike", "Puntas Staedtler"]],
  ["t", "product-type", "protectores-y-lapices", "protectores-cristal-antirreflejos-privacidad-tablet", "protector pantalla privacidad tablet", "Protectores Antirreflejos y Privacidad para Tablet", ["ESR Privacy Magnético", "Spigen EZ Fit Matte", "Mothca Mate Cristal", "JETech Privacidad", "Samsung Anti-Reflecting"]],
  ["t", "vs-comparison", "protectores-y-lapices", "paperlike-vs-bellemond-vs-esr-paper-feel", "paperlike vs bellemond vs esr", "Paperlike vs Bellemond vs ESR Paper-Feel", ["Paperlike 2.1", "Bellemond Kent Paper", "ESR Paper-Feel Magnético", "Bersem Matte"]],
  ["t", "vs-comparison", "protectores-y-lapices", "cristal-templado-9h-vs-protector-textura-papel", "cristal templado vs protector papel", "Cristal Templado 9H vs Protector Textura Papel", ["Spigen Glas.tR EZ Fit", "Paperlike 2.1", "ESR Paper-Feel Magnético", "Bellemond Kent Paper"]],
  ["t", "brand", "protectores-y-lapices", "paperlike-y-bellemond-guia-dibujo-digital", "paperlike y bellemond comparativa", "Paperlike y Bellemond: Guía para Ilustradores", ["Paperlike 2.1", "Bellemond Kent Paper", "Bellemond Magnetic", "Paperlike Pencil Grips"]],
  ["t", "brand", "protectores-y-lapices", "metapen-y-staedtler-noris-digital-guia", "metapen staedtler noris digital", "Metapen y Staedtler Noris Digital: Guía de Lápices", ["Metapen A8", "Metapen A11", "Metapen M2", "Staedtler Noris Digital Jumbo", "Staedtler Classic"]],
  ["i", null, "protectores-y-lapices", "tabla-compatibilidad-apple-pencil-cada-ipad", "compatibilidad apple pencil por ipad", "Compatibilidad del Apple Pencil con Cada iPad", ["Apple Pencil Pro", "Apple Pencil USB-C", "Logitech Crayon"]],
  ["i", null, "protectores-y-lapices", "como-poner-cristal-templado-tablet-sin-burbujas", "poner cristal templado tablet sin burbujas", "Cómo Poner un Cristal Templado sin Burbujas", ["Spigen Glas.tR EZ Fit", "Ibywind Marco Guía"]],
  ["i", null, "protectores-y-lapices", "funda-levanta-cristal-templado-solucion", "funda levanta cristal templado tablet", "Cómo Evitar que la Funda Levante el Protector", ["Spigen Glas.tR EZ Fit", "ESR Rebound"]],
  ["i", null, "protectores-y-lapices", "cuanto-desgasta-punta-protector-textura-papel", "protector papel desgasta punta pencil", "¿Cuánto Desgasta la Punta un Protector Mate?", ["Bellemond Kent Paper", "Puntas Repuesto Apple"]],
  ["i", null, "protectores-y-lapices", "cada-cuanto-cambiar-punta-apple-pencil-s-pen", "cuando cambiar punta apple pencil", "Cada Cuánto Cambiar la Punta del Apple Pencil", ["Puntas Oficiales Apple", "Puntas S Pen"]],
  ["i", null, "protectores-y-lapices", "diferencia-emr-wacom-usi-mpp-y-capacitivo", "diferencia lapiz emr usi mpp", "Wacom EMR vs USI 2.0 vs MPP: Guía de Protocolos", ["Staedtler Noris Digital", "Metapen M2"]],
  ["i", null, "protectores-y-lapices", "protector-mate-afecta-calidad-pantalla-oled-m4", "protector papel en ipad pro oled m4", "Protector Papel en iPad Pro OLED: ¿Pierde Brillo?", ["ESR Paper-Feel Magnético", "Spigen EZ Fit"]],
  ["i", null, "protectores-y-lapices", "ipad-pro-nanotexturizado-se-puede-poner-protector", "ipad pro nanotexturizado protector", "iPad Pro Nanotexturizado: ¿Admite Protector?", ["Paño Pulido Apple", "Tomtoc Sleeve 13"]],
  ["i", null, "protectores-y-lapices", "esr-paper-feel-encima-de-cristal-templado", "protector magnetico encima cristal", "¿Funciona un Protector Magnético sobre Cristal?", ["ESR Paper-Feel Magnético", "Spigen EZ Fit"]],
  ["i", null, "protectores-y-lapices", "puntas-metalicas-apple-pencil-rayan-pantalla", "puntas metalicas rayan pantalla ipad", "¿Las Puntas Metálicas Rayan la Pantalla del iPad?", ["Puntas Metálicas", "Bellemond Kent Paper"]],
  ["i", null, "protectores-y-lapices", "como-limpiar-protector-mate-textura-papel", "como limpiar protector textura papel", "Cómo Limpiar un Protector Textura Papel (Grasa)", ["Paperlike Kit Limpieza", "ESR Paper-Feel"]],
  ["i", null, "protectores-y-lapices", "por-que-apple-pencil-2-no-sirve-ipad-air-m2-m3", "apple pencil 2 no sirve ipad air m2", "Por Qué Apple Pencil 2 No Funciona en Air M2/M3", ["Apple Pencil Pro", "Apple Pencil USB-C"]],
  ["i", null, "protectores-y-lapices", "staedtler-noris-digital-en-samsung-y-scribe", "staedtler noris digital compatibilidad", "Dónde Funciona el Staedtler Noris Digital EMR", ["Staedtler Noris Digital Jumbo", "Staedtler Classic"]],
  ["i", null, "protectores-y-lapices", "que-significa-dureza-9h-y-recubrimiento-oleofobico", "que significa cristal templado 9h", "Qué Significa Dureza 9H y Capa Oleofóbica", ["Spigen Glas.tR EZ Fit", "JETech 9H"]],
  ["i", null, "protectores-y-lapices", "quitar-cristal-templado-roto-sin-rayar-tablet", "como quitar cristal templado roto", "Cómo Retirar un Cristal Templado Roto con Cuidado", ["Spigen Glas.tR EZ Fit", "ESR Armorite"]],

  // =========================================================================
  // CLUSTER 8: teclados-y-soportes (15 trans: 3 top, 6 single, 3 type, 1 vs, 2 brand | 15 info)
  // =========================================================================
  ["t", "top-ranking", "teclados-y-soportes", "mejores-fundas-con-teclado-ipad-calidad-precio", "mejores fundas con teclado ipad", "Mejores Fundas con Teclado para iPad en Amazon", ["Logitech Combo Touch", "Apple Magic Keyboard M4", "ESR Rebound Magnetic Keyboard", "Apple Magic Keyboard Folio", "Nillkin Bumper Combo"]],
  ["t", "top-ranking", "teclados-y-soportes", "mejores-fundas-acolchadas-sleeves-y-soportes-tablet", "mejores fundas acolchadas sleeve tablet", "Mejores Fundas Sleeve Acolchadas y Maletines", ["Tomtoc Portfolio A13", "Tomtoc 360 A13/A05", "MoKo Padded Sleeve", "Finpac Hard Shell", "Inateck Sleeve"]],
  ["t", "top-ranking", "teclados-y-soportes", "mejores-soportes-aluminio-y-brazos-tablet", "mejores soportes tablet aluminio", "Mejores Soportes de Aluminio y Brazos para Tablet", ["Lamicall Soporte S1", "Ugreen Plegable Aluminio", "Twelve South Compass Pro", "Lamicall Gooseneck", "Boyata Stand"]],
  ["t", "single-product", "teclados-y-soportes", "apple-magic-keyboard-ipad-pro-m4-analisis", "apple magic keyboard ipad pro m4", "Apple Magic Keyboard iPad Pro M4: Análisis Real", ["Apple Magic Keyboard M4", "Logitech Combo Touch M4", "ESR Rebound Keyboard M4", "Apple Magic Keyboard Folio"]],
  ["t", "single-product", "teclados-y-soportes", "esr-rebound-magnetic-keyboard-360-analisis", "esr rebound magnetic keyboard 360", "ESR Rebound Magnetic Keyboard 360: Análisis", ["ESR Rebound Magnetic Keyboard 360", "Apple Magic Keyboard", "Logitech Combo Touch", "Dexnor Keyboard"]],
  ["t", "single-product", "teclados-y-soportes", "tomtoc-portfolio-a13-fancycase-a05-analisis", "tomtoc portfolio a13 ipad opiniones", "Tomtoc Portfolio A13 y A05: Análisis de Viaje", ["Tomtoc Portfolio A13", "Tomtoc FancyCase A05", "Tomtoc 360 Sleeve", "Finpac Hard Shell"]],
  ["t", "single-product", "teclados-y-soportes", "logitech-keys-to-go-2-analisis-opiniones", "logitech keys to go 2 opiniones", "Logitech Keys-To-Go 2: Análisis Ultradelgado", ["Logitech Keys-To-Go 2", "Logitech Pebble Keys 2 K380s", "Logitech Combo Touch", "Apple Magic Keyboard"]],
  ["t", "single-product", "teclados-y-soportes", "lamicall-soporte-aluminio-gooseneck-analisis", "lamicall soporte tablet opiniones", "Lamicall Soporte S1 y Gooseneck: Análisis Real", ["Lamicall S1 Aluminio", "Lamicall Gooseneck", "Ugreen Plegable", "Boyata Stand"]],
  ["t", "single-product", "teclados-y-soportes", "twelve-south-compass-pro-hoverbar-duo", "twelve south compass pro opiniones", "Twelve South Compass Pro y HoverBar Duo: Reseña", ["Twelve South Compass Pro", "Twelve South HoverBar Duo", "Lamicall S1", "Ugreen Stand"]],
  ["t", "product-type", "teclados-y-soportes", "fundas-con-teclado-espanol-letra-n-ipad-android", "funda teclado ipad letra ñ español", "Fundas con Teclado en Español (Letra Ñ Física)", ["Logitech Combo Touch ES", "Apple Magic Keyboard ES", "Samsung Book Cover ES", "Logitech Keys-To-Go 2 ES", "Logitech K380s ES"]],
  ["t", "product-type", "teclados-y-soportes", "soportes-brazo-articulado-cama-kindle-tablet", "brazo articulado cama kindle tablet", "Mejores Brazos Articulados de Cama para Kindle", ["Lamicall Gooseneck", "SAIJI Brazo Rígido", "Ugreen Brazo Cama", "SYUKUYU Page Turner", "CTA Digital"]],
  ["t", "product-type", "teclados-y-soportes", "soportes-reposacabezas-coche-tablets-ninos", "soporte coche tablet reposacabezas", "Mejores Soportes de Coche para Tablets (Niños)", ["Lamicall Reposacabezas", "Tryone Car Mount", "Syncwire Soporte Coche", "Ugreen Reposacabezas", "TFY Car Mount"]],
  ["t", "vs-comparison", "teclados-y-soportes", "logitech-combo-touch-vs-apple-magic-keyboard", "logitech combo touch vs magic keyboard", "Logitech Combo Touch vs Apple Magic Keyboard", ["Logitech Combo Touch", "Apple Magic Keyboard M4", "ESR Rebound Keyboard", "Apple Magic Keyboard Folio"]],
  ["t", "brand", "teclados-y-soportes", "mejores-maletines-tomtoc-tablets-guia", "tomtoc fundas ipad tablet opiniones", "Tomtoc para Tablets: Guía de Sleeves y Portfolios", ["Tomtoc Portfolio A13", "Tomtoc FancyCase A05", "Tomtoc 360 Protective", "Tomtoc Light-A18"]],
  ["t", "brand", "teclados-y-soportes", "logitech-para-tablets-guia-accesorios", "logitech accesorios ipad tablet", "Logitech para Tablets: Teclados y Lápices", ["Logitech Combo Touch", "Logitech Rugged Folio", "Logitech Keys-To-Go 2", "Logitech Crayon USB-C", "Pebble Keys 2 K380s"]],
  ["i", null, "teclados-y-soportes", "configurar-teclado-bluetooth-espanol-enie-ipad-android", "poner ñ teclado bluetooth ipad android", "Cómo Configurar la Letra Ñ en Teclado Bluetooth", ["Logitech Keys-To-Go 2", "ESR Rebound Keyboard"]],
  ["i", null, "teclados-y-soportes", "peso-total-funda-teclado-vs-folio-y-teclado-aparte", "peso funda teclado vs teclado aparte", "Peso en Mochila: Funda Teclado vs Teclado Aparte", ["Logitech Keys-To-Go 2", "Apple Magic Keyboard"]],
  ["i", null, "teclados-y-soportes", "elegir-talla-funda-sleeve-tablet-con-funda-puesta", "talla sleeve tablet con funda puesta", "Cómo Elegir Talla de Sleeve si Ya Llevas Funda", ["Tomtoc Portfolio A13", "MoKo Sleeve 11-13"]],
  ["i", null, "teclados-y-soportes", "angulos-ergonomicos-escribir-dibujar-leer-tablet", "angulo ergonomico dibujar tablet", "Ángulos Ergonómicos para Dibujar y Leer en Tablet", ["Boyata Stand", "Zugu Case", "Lamicall S1"]],
  ["i", null, "teclados-y-soportes", "diferencia-smart-connector-vs-teclado-bluetooth", "smart connector vs bluetooth teclado", "Smart Connector vs Bluetooth en Fundas Teclado", ["Logitech Combo Touch", "ESR Rebound Keyboard"]],
  ["i", null, "teclados-y-soportes", "teclado-fisico-iso-espanol-vs-ansi-ingles", "diferencia teclado iso español y ansi", "Teclado ISO Español vs ANSI Inglés: Qué Cambia", ["Logitech Combo Touch ES", "Logitech K380s"]],
  ["i", null, "teclados-y-soportes", "cuanto-peso-aguanta-brazo-gooseneck-cama", "brazo cama aguanta ipad pro 13", "¿Qué Brazo de Cama Aguanta un iPad de 13 Pulgadas?", ["SAIJI Brazo Rígido", "Lamicall Gooseneck"]],
  ["i", null, "teclados-y-soportes", "montar-setup-lectura-cama-kindle-brazo-pasapaginas", "setup lectura cama kindle", "Cómo Montar tu Setup de Lectura en la Cama", ["SYUKUYU RF Page Turner", "Lamicall Gooseneck"]],
  ["i", null, "teclados-y-soportes", "funda-sleeve-cabe-ipad-con-magic-keyboard", "sleeve para ipad con magic keyboard", "Qué Funda Sleeve Cabe un iPad con Magic Keyboard", ["Tomtoc 360 11/13", "Tomtoc Portfolio A13"]],
  ["i", null, "teclados-y-soportes", "soporte-cocina-pared-magnetico-tablet-consejos", "soporte pared tablet cocina", "Soportes de Pared y Cocina para Tablet: Guía", ["Twelve South HoverBar", "Lamicall Wall Mount"]],
  ["i", null, "teclados-y-soportes", "atajos-teclado-imprescindibles-ipados-y-android", "atajos teclado ipad android", "Atajos de Teclado Clave para iPadOS y Android", ["Logitech Combo Touch", "Apple Magic Keyboard"]],
  ["i", null, "teclados-y-soportes", "proteger-tablet-vuelos-equipaje-mano-consejos", "llevar tablet en avion funda", "Cómo Llevar tu Tablet en Avión sin Golpes", ["Tomtoc Portfolio A13", "Finpac Hard Shell"]],
  ["i", null, "teclados-y-soportes", "limpiar-teclado-tela-logitech-combo-touch", "como limpiar logitech combo touch", "Cómo Limpiar el Teclado y Trackpad de tu Funda", ["Logitech Combo Touch", "Kit Limpieza Teclado"]],
  ["i", null, "teclados-y-soportes", "evitar-bateria-baja-teclado-bluetooth-tablet", "bateria teclado bluetooth ipad", "Cómo Ahorrar Batería en Teclados Bluetooth", ["Logitech Keys-To-Go 2", "Logitech K380s"]],
  ["i", null, "teclados-y-soportes", "compatibilidad-hub-usb-c-con-funda-gruesa", "hub usb c no encaja con funda tablet", "Hub USB-C con Funda Gruesa: Cómo Evitar Topes", ["Ugreen Hub USB-C Cable", "Anker Hub USB-C"]],
];

// Validate raw count
if (RAW_ENTRIES.length !== 240) {
  throw new Error(`Expected 240 RAW_ENTRIES, got ${RAW_ENTRIES.length}`);
}

const CLUSTERS = [
  "fundas-ipad",
  "fundas-samsung-tab",
  "fundas-xiaomi-pad",
  "fundas-lenovo-huawei",
  "fundas-kindle",
  "fundas-kobo-ereaders",
  "protectores-y-lapices",
  "teclados-y-soportes",
];

function makeMetaDescription(type, subtype, title, kw, models) {
  const topModels = (models || []).slice(0, 2).join(" y ");
  let desc = "";
  if (type === "transactional") {
    if (subtype === "single-product") {
      desc = `Análisis completo de ${kw}: materiales, ajuste real, pros, contras y comparativa frente a ${topModels} en Amazon.`;
    } else if (subtype === "vs-comparison") {
      desc = `Comparativa directa ${title}. Analizamos ajuste, materiales, protección, peso y precio real para elegir la mejor en Amazon.`;
    } else if (subtype === "brand") {
      desc = `Guía de ${kw}: diferencias entre gamas, compatibilidad exacta y modelos más recomendados (${topModels}) en Amazon.`;
    } else if (subtype === "product-type") {
      desc = `Selección de ${kw} con ajuste verificado. Comparamos ${topModels} y alternativas reales disponibles en Amazon España y América.`;
    } else {
      desc = `Ranking actualizado de ${kw}. Comparamos ${topModels} y opciones reales verificadas por medidas y compatibilidad en Amazon.`;
    }
  } else {
    desc = `Guía práctica sobre ${kw}. Respuesta directa con medidas exactas en milímetros, códigos de modelo y consejos para evitar errores.`;
  }
  if (desc.length > 155) desc = desc.slice(0, 152).replace(/\s+\S*$/, "") + ".";
  if (desc.length < 120) desc += " Verificado en QueFundaLeQueda.com.";
  return desc;
}

function makeSecondaryKeywords(type, kw, cluster) {
  const base = kw.toLowerCase();
  if (type === "transactional") {
    return [
      `${base} amazon`,
      `${base} opiniones`,
      `comparativa ${base}`,
      `compatibilidad ${cluster.replace(/-/g, " ")}`,
    ];
  }
  return [
    `${base} guia`,
    `${base} medidas`,
    `compatibilidad ${base}`,
    `evitar errores ${cluster.replace(/-/g, " ")}`,
  ];
}

// Build object list
const items = RAW_ENTRIES.map((row, idx) => {
  const [tCode, subtype, cluster, slug, primaryKeyword, title, amazonBrandsModels] = row;
  const type = tCode === "t" ? "transactional" : "informational";
  const requiresImage = type === "transactional" && Object.prototype.hasOwnProperty.call(PHOTO_BRIEFS, slug);
  return {
    id: idx + 1,
    type,
    transactionalSubtype: type === "transactional" ? subtype : null,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: makeSecondaryKeywords(type, primaryKeyword, cluster),
    searchIntentSummary:
      type === "transactional"
        ? `Intención comercial (${subtype}) centrada en "${primaryKeyword}" con modelos reales de Amazon.`
        : `Intención informativa/técnica centrada en resolver "${primaryKeyword}" con datos exactos.`,
    title,
    metaDescription: makeMetaDescription(type, subtype, title, primaryKeyword, amazonBrandsModels),
    relatedClusterSlugs: [],
    amazonBrandsModels,
    targetWords: type === "transactional" ? "1200-1800" : "900-1300",
    minWords: type === "transactional" ? 1100 : 850,
    requiresImage,
    uniqueVisualBrief: requiresImage ? PHOTO_BRIEFS[slug] : null,
    seoStatus: "vault",
    releaseAt: "",
    status: "pending",
  };
});

// 1. Assign Day-1 Active Wave (48 items = 6 per cluster)
for (const c of CLUSTERS) {
  const cItems = items.filter((it) => it.cluster === c);
  const photoItems = cItems.filter((it) => it.requiresImage);
  const nonPhotoTrans = cItems.filter((it) => it.type === "transactional" && !it.requiresImage);
  const nonPhotoSingle = nonPhotoTrans.find((it) => it.transactionalSubtype === "single-product") || nonPhotoTrans[0];
  const infoItems = cItems.filter((it) => it.type === "informational");

  const picked = [
    ...photoItems,
    ...(nonPhotoSingle ? [nonPhotoSingle] : []),
  ];
  const needInfo = 6 - picked.length;
  picked.push(...infoItems.slice(0, needInfo));

  for (const p of picked) {
    p.seoStatus = "indexed";
    p.releaseAt = LAUNCH_DATE;
  }
}

// 2. Build 120-day Vault calendar (2026-12-19 to 2027-04-17, pattern [2,2,1,2,1] = 192 slots)
function addDays(iso, days) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const PATTERN = [2, 2, 1, 2, 1];
const daySlots = [];
for (let day = 0; day < 120; day++) {
  const dt = addDays("2026-12-19", day);
  const cap = PATTERN[day % PATTERN.length];
  daySlots.push({ date: dt, cap, assigned: [] });
}

// Interleave remaining vault items cleanly with Round-Robin across clusters & alternating types
const vaultPool = items.filter((it) => it.seoStatus === "vault");
const queues = new Map();
for (const c of CLUSTERS) {
  const cTrans = vaultPool.filter((it) => it.cluster === c && it.type === "transactional");
  const cInfo = vaultPool.filter((it) => it.cluster === c && it.type === "informational");
  queues.set(c, { t: cTrans, i: cInfo });
}

let clusterCursor = 0;
let preferTrans = true;

for (const slot of daySlots) {
  for (let s = 0; s < slot.cap; s++) {
    const usedClustersToday = new Set(slot.assigned.map((a) => a.cluster));
    const usedTypesToday = new Set(slot.assigned.map((a) => a.type));
    const wantType = slot.cap === 2 && s === 1
      ? (usedTypesToday.has("transactional") ? "i" : "t")
      : (preferTrans ? "t" : "i");

    let chosen = null;

    // Pass 1: Different cluster & preferred type
    for (let step = 0; step < CLUSTERS.length; step++) {
      const c = CLUSTERS[(clusterCursor + step) % CLUSTERS.length];
      if (usedClustersToday.has(c)) continue;
      const q = queues.get(c);
      if (q[wantType].length > 0) {
        chosen = q[wantType].shift();
        clusterCursor = (clusterCursor + step + 1) % CLUSTERS.length;
        break;
      }
    }

    // Pass 2: Different cluster & any type
    if (!chosen) {
      const altType = wantType === "t" ? "i" : "t";
      for (let step = 0; step < CLUSTERS.length; step++) {
        const c = CLUSTERS[(clusterCursor + step) % CLUSTERS.length];
        if (usedClustersToday.has(c)) continue;
        const q = queues.get(c);
        if (q[altType].length > 0) {
          chosen = q[altType].shift();
          clusterCursor = (clusterCursor + step + 1) % CLUSTERS.length;
          break;
        }
      }
    }

    // Pass 3: Any remaining item (different type if same cluster)
    if (!chosen) {
      for (const c of CLUSTERS) {
        const q = queues.get(c);
        const alt = usedTypesToday.has("transactional") ? "i" : "t";
        if (q[alt].length > 0) { chosen = q[alt].shift(); break; }
        if (q.t.length > 0) { chosen = q.t.shift(); break; }
        if (q.i.length > 0) { chosen = q.i.shift(); break; }
      }
    }

    if (!chosen) throw new Error(`Ran out of vault items on ${slot.date}`);
    chosen.releaseAt = slot.date;
    slot.assigned.push(chosen);
  }
  preferTrans = !preferTrans;
}

// 3. Assign chronological relatedClusterSlugs (only releaseAt <= own releaseAt)
for (const item of items) {
  const candidates = items
    .filter((other) => other.slug !== item.slug && other.releaseAt <= item.releaseAt)
    .sort((a, b) => {
      const sameA = a.cluster === item.cluster ? 0 : 1;
      const sameB = b.cluster === item.cluster ? 0 : 1;
      if (sameA !== sameB) return sameA - sameB;
      const diffTypeA = a.type !== item.type ? 0 : 1;
      const diffTypeB = b.type !== item.type ? 0 : 1;
      if (diffTypeA !== diffTypeB) return diffTypeA - diffTypeB;
      if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
      return b.releaseAt.localeCompare(a.releaseAt) || a.id - b.id;
    });
  item.relatedClusterSlugs = candidates.slice(0, 4).map((c) => c.slug);
}

// Sort cleanly: Day-1 photo first, Day-1 remaining, then Vault ascending by releaseAt
items.sort((a, b) => {
  if (a.seoStatus !== b.seoStatus) return a.seoStatus === "indexed" ? -1 : 1;
  if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
  return a.releaseAt.localeCompare(b.releaseAt) || a.cluster.localeCompare(b.cluster) || a.id - b.id;
});
items.forEach((it, i) => { it.id = i + 1; });

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
const lines = [
  "[",
  ...items.map((it, i) => `  ${JSON.stringify(it)}${i < items.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");
console.log(`Generated ${items.length} entries in data/seo-plan.json`);
