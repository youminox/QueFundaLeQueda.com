#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for QueFundaLeQueda.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `quefundalequeda-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quefundalequeda-images";
const TOKEN = process.env.QFLQ_IMG_TOKEN || "qflq-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm editorial eye-level desk framing",
  "50mm shallow depth-of-field close-up highlighting case fabric and anodized edges",
  "three-quarter wide workspace perspective",
  "clean 45-degree diagonal product photography angle",
  "85mm crisp macro shot focusing on magnetic hinge and stylus contour",
  "overhead flat-lay editorial arrangement",
  "low-angle shot looking slightly upward along the propped tablet stand",
  "side-profile framing emphasizing slim magnetic folio thickness",
  "relaxed candid three-quarter reading corner framing",
  "tight horizontal framing anchored beside a ceramic coffee cup and notebook",
];

const LIGHTINGS = [
  "soft diffused morning sunlight streaming through a tall side window",
  "crisp neutral 5000K overcast studio daylight with gentle shadows",
  "warm late-afternoon golden-hour light raking across matte desk textures",
  "cozy warm reading lamp glow blended with twilight room ambiance",
  "bright Scandinavian skylight illumination with natural reflections",
  "subtle directional side-lighting emphasizing woven fabric and vegan leather grain",
  "clean balanced natural window light in a modern apartment",
];

const SETTINGS = [
  "minimalist light oak home office desk",
  "sunlit architectural café table with travertine stone top",
  "cozy linen armchair reading nook beside a knitted throw blanket",
  "dark walnut designer studio table with ceramic accessories",
  "modern university library wooden study desk",
  "airy Mediterranean bedroom bedside nightstand",
  "sleek matte slate drafting table in an illustrator studio",
  "bright travertine kitchen island corner",
  "executive travel lounge table beside a leather backpack",
  "warm concrete-and-wood contemporary living room coffee table",
];

const PALETTES = [
  "warm sandstone, charcoal matte, brushed aluminum, soft ivory",
  "natural white oak, midnight navy, crisp cream, slate gray",
  "rich walnut, warm cognac tan, graphite, muted linen",
  "sage matcha green, pale alabaster, soft taupe, anodized silver",
  "deep obsidian, champagne gold accent, warm greige, smoky glass",
  "terracotta muted clay, stone gray, soft off-white, matte black",
  "cool arctic blue-gray, titanium silver, crisp white, charcoal",
  "olive drab, warm travertine, espresso wood, matte black",
  "dusty lavender-gray, pale birch, brushed steel, ivory",
  "forest pine, warm brass accent, dark slate, soft oatmeal",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

export function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 120; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 119) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action = "neatly staged for authentic real-world editorial tech accessory review photography";
  const prompt = `${subject}, ${chosen.angle}, set on a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 26) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 26, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return {
    buffer: out,
    bytes: out.length,
    width: meta.width || width,
    height: meta.height || Math.round((width * 2) / 3),
  };
}

function syncImageIntoArticleJson(slug, info, altText) {
  const artPath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(artPath)) return;
  try {
    const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
    art.requiresImage = true;
    art.image = info.imagePath;
    art.imageWidth = info.width;
    art.imageHeight = info.height;
    art.imageAlt = art.imageAlt || altText;
    fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
  } catch {
    // ignore if article not written yet
  }
}

export async function generateImageForItem(item, index, usedPrompts) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Image generation prohibited unless type==="transactional" && requiresImage===true (${item?.slug})`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      const info = {
        slug: item.slug,
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: meta.width || 840,
        height: meta.height || 560,
        cached: true,
      };
      syncImageIntoArticleJson(item.slug, info, item.title);
      return info;
    }
  }

  const existingDiskCount = countExistingImagesOnDisk();
  const existingLoggedSlugs = new Set(usedPrompts.map((u) => u.slug));
  if (
    existingDiskCount >= MAX_TOTAL_IMAGES ||
    (!existingLoggedSlugs.has(item.slug) && existingLoggedSlugs.size >= MAX_TOTAL_IMAGES)
  ) {
    throw new Error(
      `STRICT IMAGE CAP REACHED (${existingDiskCount}/${MAX_TOTAL_IMAGES} on disk, ${existingLoggedSlugs.size}/${MAX_TOTAL_IMAGES} logged): Blocking API call for ${item.slug}`
    );
  }

  const parts = buildUniquePromptParts(item, index, usedPrompts);

  let data = null;
  let lastErr = null;
  const delays = [3000, 8000, 15000, 25000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-qflq-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt: parts.prompt,
          size: "landscape",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok && json.b64_json) {
        data = json;
        break;
      }
      const errText = String(json.error || res.status);
      lastErr = new Error(`Image API failed for ${item.slug}: ${errText}`);
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(errText)) {
        throw lastErr;
      }
      if (res.status < 500 && res.status !== 429) break;
    } catch (err) {
      lastErr = err;
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(String(err))) throw err;
    }
    if (attempt < delays.length) {
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }

  if (!data?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const opt = await optimizeWebpUnder100KB(rawBuf);
  if (opt.bytes >= MAX_BYTES) {
    throw new Error(`Optimized image still >= 100 KB (${opt.bytes} bytes) for ${item.slug}`);
  }

  fs.writeFileSync(outPath, opt.buffer);

  const record = {
    slug: item.slug,
    subject: parts.subject,
    action: parts.action,
    setting: parts.setting,
    lighting: parts.lighting,
    palette: parts.palette,
    angle: parts.angle,
    signature: parts.signature,
    prompt: parts.prompt,
    model: data.model || "gpt-image-2.5-flare",
    quality: "low",
    output_format: "webp",
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedPrompts.findIndex((u) => u.slug === item.slug);
  if (existingIdx >= 0) usedPrompts[existingIdx] = record;
  else usedPrompts.push(record);

  const info = {
    slug: item.slug,
    imagePath: `/images/articles/${item.slug}.webp`,
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    cached: false,
  };
  syncImageIntoArticleJson(item.slug, info, item.title);
  return info;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const arg = process.argv[2];
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const used = loadUsedPrompts();

  if (arg === "--all") {
    const targets = plan.map((it, idx) => ({ it, idx })).filter(({ it }) => it.requiresImage === true);
    console.log(`Generating up to ${targets.length} flagship images (hard cap ${MAX_TOTAL_IMAGES})...`);
    let i = 0;
    for (const { it } of targets) {
      const r = await generateImageForItem(it, i++, used);
      saveUsedPrompts(used);
      console.log(`  [${used.length}/${MAX_TOTAL_IMAGES}] ${r.slug}: ${r.bytes} bytes (${r.width}x${r.height})${r.cached ? " [cached]" : ""}`);
    }
  } else if (arg) {
    const idx = plan.findIndex((i) => i.slug === arg);
    if (idx < 0) {
      console.error(`Slug not found in data/seo-plan.json: ${arg}`);
      process.exit(1);
    }
    const result = await generateImageForItem(plan[idx], idx, used);
    saveUsedPrompts(used);
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.error("Usage: node scripts/generate-image.mjs <transactional-slug> | --all");
    process.exit(1);
  }
}
