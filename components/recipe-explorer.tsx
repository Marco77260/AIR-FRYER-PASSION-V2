"use client";

import { useMemo, useState } from "react";
import { Clock3, Search, Thermometer } from "lucide-react";
import type { Recipe } from "@/data/featured";
import { recipeVisual } from "@/data/recipe-visuals";

const categories = ["Toutes", "Viandes", "Légumes", "Poissons", "Végétarien", "Desserts", "Snacks"];

function normalized(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function RecipeExplorer({ items }: { items: Recipe[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Toutes");
  const [visibleArchive, setVisibleArchive] = useState(12);
  const filtered = useMemo(() => items.filter((item) =>
    (category === "Toutes" || item.category === category) &&
    normalized(`${item.title} ${item.summary} ${item.category} ${item.ingredients.join(" ")}`).includes(normalized(query))
  ), [items, query, category]);
  const verified = filtered.filter((item) => item.status !== "archive");
  const archive = filtered.filter((item) => item.status === "archive");

  return <div className="explorer">
    <div className="explorer-controls">
      <label className="search-box"><Search size={20} aria-hidden="true" /><span className="sr-only">Rechercher une recette</span><input value={query} onChange={(event) => { setQuery(event.target.value); setVisibleArchive(12); }} placeholder="Chercher du poulet, du saumon, des légumes…" /></label>
      <span className="recipe-count" aria-live="polite">{filtered.length} recette{filtered.length > 1 ? "s" : ""}</span>
    </div>
    <div className="category-tabs" role="group" aria-label="Filtrer par catégorie">
      {categories.map((name) => <button key={name} type="button" className={category === name ? "active" : ""} aria-pressed={category === name} onClick={() => { setCategory(name); setVisibleArchive(12); }}>{name}</button>)}
    </div>
    {!filtered.length && <div className="empty-results">Aucune recette trouvée. Essayez un autre ingrédient ou une autre catégorie.</div>}
    {verified.length > 0 && <section className="collection-group" aria-labelledby="verified-title">
      <div className="collection-heading"><div><span className="eyebrow">AVEC SOURCES</span><h3 id="verified-title">Recettes documentées</h3></div><p>Réglages recoupés et sécurité de cuisson indiquée. Adaptations non testées en cuisine.</p></div>
      <div className="recipe-grid">{verified.map((item) => <a key={item.slug} className="recipe-card" href={`/recettes/${item.slug}/`}>
        <div className="recipe-photo"><img src={recipeVisual(item.slug, item.category)} alt="" loading="lazy" /><span>Visuel d’inspiration</span></div>
        <div className="recipe-copy"><span className="recipe-category">{item.category}</span><h4>{item.title}</h4><p>{item.summary}</p><div className="recipe-meta"><span><Clock3 size={16} aria-hidden="true" /> {item.minutes} min</span><span><Thermometer size={16} aria-hidden="true" /> {item.ovenTemperature} °C</span></div></div>
      </a>)}</div>
    </section>}
    {archive.length > 0 && <section className="collection-group archive-group" aria-labelledby="archive-title">
      <div className="collection-heading"><div><span className="eyebrow">À VÉRIFIER</span><h3 id="archive-title">Dans l’ancien catalogue</h3></div><p>Ces fiches sont consultables. Leurs réglages n’ont pas encore été vérifiés avec des sources externes.</p></div>
      <div className="archive-grid">{archive.slice(0, visibleArchive).map((item) => <a className="archive-card" href={`/recettes/${item.slug}/`} key={item.slug}>
        <span className="archive-category">{item.category}</span><strong>{item.title}</strong><span>Voir les ingrédients et la fiche</span>
      </a>)}</div>
      {archive.length > visibleArchive && <button className="button button-outline recipe-more" type="button" onClick={() => setVisibleArchive((count) => count + 12)}>Afficher 12 autres recettes</button>}
    </section>}
  </div>;
}
