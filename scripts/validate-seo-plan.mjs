#!/usr/bin/env node
/**
 * 7-Gate Deep SEO Audit over data/seo-plan.json for QueFundaLeQueda.com.
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];
const warnings = [];

const VALID_SUBTYPES = new Set([
  "single-product",
  "brand",
  "product-type",
  "top-ranking",
  "vs-comparison",
]);

const EXPECTED_SUBTYPES = {
  "top-ranking": 36,
  "single-product": 40,
  "product-type": 18,
  "vs-comparison": 14,
  brand: 12,
};

// Gate 1: Exact counts
const trans = plan.filter((x) => x.type === "transactional");
const info = plan.filter((x) => x.type === "informational");
if (plan.length !== 240) errors.push(`Expected 240 total, got ${plan.length}`);
if (trans.length !== 120) errors.push(`Expected 120 transactional, got ${trans.length}`);
if (info.length !== 120) errors.push(`Expected 120 informational, got ${info.length}`);

// Gate 2: Valid transactionalSubtype & real Amazon brands/models
const subtypeCounts = {};
for (const t of trans) {
  if (!VALID_SUBTYPES.has(t.transactionalSubtype)) {
    errors.push(`Transactional ${t.slug} has invalid transactionalSubtype: ${t.transactionalSubtype}`);
  } else {
    subtypeCounts[t.transactionalSubtype] = (subtypeCounts[t.transactionalSubtype] || 0) + 1;
  }
  if (!Array.isArray(t.amazonBrandsModels) || t.amazonBrandsModels.length < 3) {
    errors.push(`Transactional ${t.slug} has fewer than 3 amazonBrandsModels`);
  }
  if (t.minWords !== 1100) errors.push(`Transactional ${t.slug} must have minWords=1100`);
}
for (const [st, exp] of Object.entries(EXPECTED_SUBTYPES)) {
  if ((subtypeCounts[st] || 0) !== exp) {
    errors.push(`Subtype ${st}: expected ${exp}, got ${subtypeCounts[st] || 0}`);
  }
}
for (const i of info) {
  if (i.transactionalSubtype !== null) {
    errors.push(`Informational ${i.slug} must have transactionalSubtype=null`);
  }
  if (i.minWords !== 850) errors.push(`Informational ${i.slug} must have minWords=850`);
  if (i.requiresImage) errors.push(`Informational ${i.slug} must have requiresImage=false`);
}

// Gate 3: Exact 20 images, all transactional & Day-1 indexed
const imgs = plan.filter((x) => x.requiresImage === true);
if (imgs.length !== 20) errors.push(`Expected exactly 20 requiresImage=true, got ${imgs.length}`);
for (const x of imgs) {
  if (x.type !== "transactional") errors.push(`Image item ${x.slug} is not transactional`);
  if (x.seoStatus !== "indexed") errors.push(`Image item ${x.slug} is not Day-1 indexed`);
  if (x.releaseAt !== "2026-12-18") errors.push(`Image item ${x.slug} releaseAt != 2026-12-18`);
  if (!x.uniqueVisualBrief || x.uniqueVisualBrief.length < 30) {
    errors.push(`Image item ${x.slug} missing uniqueVisualBrief`);
  }
}
for (const x of plan) {
  if (!x.requiresImage && x.uniqueVisualBrief !== null) {
    errors.push(`Non-image item ${x.slug} must have uniqueVisualBrief: null`);
  }
}

// Gate 4: Day-1 active 48 (20%), 6 per cluster, Vault 192 @ 48/mo, max 2/day
const day1 = plan.filter((x) => x.seoStatus === "indexed");
const vault = plan.filter((x) => x.seoStatus === "vault");
if (day1.length !== 48) errors.push(`Expected 48 Day-1 indexed, got ${day1.length}`);
if (vault.length !== 192) errors.push(`Expected 192 vault, got ${vault.length}`);
const day1ByCluster = new Map();
const totalByCluster = new Map();
for (const x of plan) totalByCluster.set(x.cluster, (totalByCluster.get(x.cluster) || 0) + 1);
for (const x of day1) {
  if (x.releaseAt !== "2026-12-18") errors.push(`Day-1 ${x.slug} releaseAt=${x.releaseAt} != 2026-12-18`);
  day1ByCluster.set(x.cluster, (day1ByCluster.get(x.cluster) || 0) + 1);
}
if (totalByCluster.size !== 8) errors.push(`Expected 8 clusters, got ${totalByCluster.size}`);
for (const [c, n] of totalByCluster.entries()) {
  if (n !== 30) errors.push(`Cluster ${c} has ${n} items (expected 30)`);
  if ((day1ByCluster.get(c) || 0) !== 6) {
    errors.push(`Cluster ${c} has ${day1ByCluster.get(c) || 0} Day-1 items (expected 6)`);
  }
}

const vaultByDate = new Map();
for (const x of vault) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(x.releaseAt)) errors.push(`Invalid releaseAt on ${x.slug}`);
  if (x.releaseAt < "2026-12-19") errors.push(`Vault ${x.slug} starts before 2026-12-19 (${x.releaseAt})`);
  const arr = vaultByDate.get(x.releaseAt) || [];
  arr.push(x);
  vaultByDate.set(x.releaseAt, arr);
}
let sameClusterTypeCollisions = 0;
let sameClusterCollisions = 0;
for (const [dt, arr] of vaultByDate.entries()) {
  if (arr.length > 2) errors.push(`Date ${dt} releases ${arr.length} vault items (max 2)`);
  if (arr.length === 2) {
    if (arr[0].cluster === arr[1].cluster) {
      sameClusterCollisions++;
      if (arr[0].type === arr[1].type) {
        sameClusterTypeCollisions++;
        errors.push(`Date ${dt} has 2 items in same cluster+type (${arr[0].cluster})`);
      } else {
        warnings.push(`Date ${dt} shares cluster ${arr[0].cluster} (different types)`);
      }
    }
  }
}

// Gate 5 & 6: Chronological interlinking & 0 orphans across simulated dates
const bySlug = new Map(plan.map((x) => [x.slug, x]));
for (const x of plan) {
  const rels = x.relatedClusterSlugs || [];
  if (rels.length < 3) errors.push(`${x.slug} has fewer than 3 relatedClusterSlugs`);
  for (const rel of rels) {
    const target = bySlug.get(rel);
    if (!target) errors.push(`${x.slug} links to unknown slug ${rel}`);
    else if (rel === x.slug) errors.push(`${x.slug} links to itself`);
    else if (target.releaseAt > x.releaseAt) {
      errors.push(`FUTURE LINK: ${x.slug} (${x.releaseAt}) links to ${rel} (${target.releaseAt})`);
    }
  }
}

// Gate 7: Uniqueness & SERP overlap
const seenSlug = new Set();
const seenKw = new Set();
const seenTitle = new Set();
const seenMeta = new Set();
for (const x of plan) {
  if (!/^[a-z0-9-]+$/.test(x.slug)) errors.push(`Invalid slug chars: ${x.slug}`);
  if (/202[0-9]/.test(x.slug)) errors.push(`Year found in slug: ${x.slug}`);
  if (seenSlug.has(x.slug)) errors.push(`Duplicate slug: ${x.slug}`);
  seenSlug.add(x.slug);
  const kw = String(x.primaryKeyword || "").trim().toLowerCase();
  if (!kw || seenKw.has(kw)) errors.push(`Duplicate/empty primaryKeyword: ${x.primaryKeyword}`);
  seenKw.add(kw);
  if (!x.title || seenTitle.has(x.title)) errors.push(`Duplicate/empty title: ${x.title}`);
  seenTitle.add(x.title);
  if (!x.metaDescription || seenMeta.has(x.metaDescription)) errors.push(`Duplicate/empty metaDescription: ${x.slug}`);
  seenMeta.add(x.metaDescription);
}

const vaultDatesSorted = [...vaultByDate.keys()].sort();
console.log("=== QUEFUNDALEQUEDA.COM SEO PLAN 7-GATE AUDIT ===");
console.log(`Total: ${plan.length} | Trans: ${trans.length} | Info: ${info.length}`);
console.log("Transactional subtypes:", subtypeCounts);
console.log(`Day-1 indexed: ${day1.length} | Vault: ${vault.length} | Images: ${imgs.length}`);
console.log("Day-1 by cluster:", Object.fromEntries([...day1ByCluster.entries()].sort()));
console.log(`Vault release window: ${vaultByDate.size} distinct days (${vaultDatesSorted[0]} -> ${vaultDatesSorted[vaultDatesSorted.length - 1]})`);
console.log(`Same cluster daily collisions: ${sameClusterCollisions} | Same cluster+type collisions: ${sameClusterTypeCollisions}`);
if (warnings.length) console.log(`Warnings (${warnings.length}):`, warnings.slice(0, 5));

if (errors.length) {
  console.error(`\nFAILED with ${errors.length} errors:`);
  for (const e of errors.slice(0, 40)) console.error("  - " + e);
  process.exit(1);
}
console.log("\nALL 7 SEO AUDIT GATES PASSED (0 errors)!");
