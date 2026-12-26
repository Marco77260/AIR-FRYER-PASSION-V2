import { featuredRecipes, illustrationFor, type Recipe, type Source } from "@/data/featured";
import originalDrafts from "@/data/recipes-drafts.json";
import publishedExport from "@/data/recettes-publiees-export.json";

const archiveRecipes: Recipe[] = originalDrafts.map((item) => {
  const found = item.steps.join(" ").match(/température à cœur\s*:\s*(\d+)\s*°C/i);
  const category = item.cat === "Poulet" ? "Viandes" : item.cat;
  return {
    slug: item.slug, title: item.title, category,
    summary: `Issue de l’ancien catalogue · ${item.ingredients[0]}. Réglage à confirmer selon votre appareil.`,
    ingredients: item.ingredients, steps: item.steps, sources: [],
    verificationNote: "Recette reprise de l’ancien site. Ses réglages n’ont pas encore été recoupés avec des sources externes et elle n’a pas été testée en cuisine.",
    minutes: item.minutes, ovenTemperature: item.temp,
    coreTemperature: found ? Number(found[1]) : null,
    illustration: illustrationFor(category), status: "archive",
  };
});

function parseList(value: string): string[] {
  try { const result: unknown = JSON.parse(value); return Array.isArray(result) ? result.filter((item): item is string => typeof item === "string") : []; }
  catch { return []; }
}
function parseSources(value: string): Source[] {
  try { const result: unknown = JSON.parse(value); return Array.isArray(result) ? result.filter((item): item is Source => typeof item?.label === "string" && typeof item?.url === "string") : []; }
  catch { return []; }
}

const publishedRecipes: Recipe[] = publishedExport.map((row) => ({
  slug: row.slug, title: row.title, category: row.category, summary: row.summary,
  ingredients: parseList(row.ingredients_json), steps: parseList(row.steps_json),
  sources: parseSources(row.sources_json), verificationNote: row.verification_note,
  minutes: row.minutes, ovenTemperature: row.oven_temperature,
  coreTemperature: row.core_temperature, publishedAt: row.published_at,
  illustration: illustrationFor(row.category),
})).sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));

export function allRecipes(): Recipe[] {
  // Later approved recipes can replace an archived slug without duplicating its card.
  const slugs = new Set([...publishedRecipes, ...featuredRecipes].map((item) => item.slug));
  return [...publishedRecipes, ...featuredRecipes, ...archiveRecipes.filter((item) => !slugs.has(item.slug))];
}

export function recipeBySlug(slug: string): Recipe | null {
  return allRecipes().find((item) => item.slug === slug) ?? null;
}
