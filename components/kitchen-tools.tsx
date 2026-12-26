"use client";

import { useMemo, useState } from "react";
import { Clock3, Thermometer, Search, ChefHat } from "lucide-react";
import type { Recipe } from "@/data/featured";

const clean = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export function KitchenTools({ recipes }: { recipes: Recipe[] }) {
  const [ovenTemperature, setOvenTemperature] = useState(200);
  const [ovenMinutes, setOvenMinutes] = useState(30);
  const [ingredients, setIngredients] = useState("");
  const validTemperature = Number.isFinite(ovenTemperature) && ovenTemperature >= 110 && ovenTemperature <= 240;
  const validMinutes = Number.isFinite(ovenMinutes) && ovenMinutes >= 5 && ovenMinutes <= 180;
  const temperature = validTemperature ? Math.max(80, Math.min(200, Math.round((ovenTemperature - 20) / 5) * 5)) : null;
  const minutes = validMinutes ? Math.max(3, Math.round(ovenMinutes * .8)) : null;
  const tokens = useMemo(() => ingredients.split(/[,;\n]+/).map(clean).filter((value) => value.length > 1).slice(0, 8), [ingredients]);
  const matches = useMemo(() => recipes.map((recipe) => ({
    recipe,
    count: tokens.filter((token) => recipe.ingredients.some((line) => clean(line).includes(token)) || clean(recipe.title).includes(token)).length,
  })).filter((item) => item.count > 0).sort((a, b) => b.count - a.count || Number(a.recipe.status === "archive") - Number(b.recipe.status === "archive") || a.recipe.minutes - b.recipe.minutes).slice(0, 5), [recipes, tokens]);

  return <div className="tools-grid">
    <article className="tool-card converter-card"><div className="tool-icon"><Thermometer size={24} /></div><h3>Du four à l’Air Fryer</h3><p>Entrez les réglages d’une recette prévue pour un <strong>four traditionnel</strong> et obtenez un point de départ.</p>
      <div className="converter-inputs"><label>Four · température<input type="number" min="110" max="240" step="5" value={ovenTemperature} onChange={(event) => setOvenTemperature(Number(event.target.value))} aria-label="Température du four traditionnel en degrés Celsius" /><span>°C</span></label><label>Four · durée<input type="number" min="5" max="180" step="1" value={ovenMinutes} onChange={(event) => setOvenMinutes(Number(event.target.value))} aria-label="Durée de cuisson au four en minutes" /><span>min</span></label></div>
      <div className="converter-result" aria-live="polite">{temperature !== null && minutes !== null ? <><span>POINT DE DÉPART AIR FRYER</span><strong><Thermometer size={23} /> {temperature} °C <i /> <Clock3 size={23} /> {minutes} min</strong></> : <p>Indiquez une température entre 110 et 240 °C et une durée de 5 à 180 min.</p>}</div>
      <p className="tool-fineprint">Estimation pour aliments frais : environ 20 °C et 20 % de temps en moins, d’après <a href="https://www.youtube.com/watch?v=2-9A32y3XJQ" target="_blank" rel="noopener noreferrer">Instant Pot UK</a>. Contrôlez tôt la cuisson, respectez la notice et vérifiez les viandes à cœur.</p>
    </article>
    <article className="tool-card pantry-card"><div className="tool-icon"><ChefHat size={24} /></div><h3>Qu’avez-vous sous la main ?</h3><p>Saisissez vos ingrédients, séparés par des virgules. Le moteur retrouve les recettes publiées qui les utilisent.</p>
      <label className="pantry-input"><Search size={20} /><span className="sr-only">Vos ingrédients</span><input value={ingredients} onChange={(event) => setIngredients(event.target.value)} placeholder="Ex. poulet, citron, thym" /></label>
      <div className="pantry-examples"><span>Essayez :</span>{["poulet, citron", "pommes de terre", "saumon"].map((example) => <button key={example} type="button" onClick={() => setIngredients(example)}>{example}</button>)}</div>
      {tokens.length > 0 && <div className="pantry-results" aria-live="polite"><span className="pantry-result-title">{matches.length ? "Recettes à découvrir" : "Aucune recette pour ces ingrédients"}</span>{matches.map(({ recipe, count }) => <a href={`/recettes/${recipe.slug}/`} key={recipe.slug}><span><strong>{recipe.title}</strong><small>{count} ingrédient{count > 1 ? "s" : ""} retrouvé{count > 1 ? "s" : ""} · {recipe.status === "archive" ? "ancien catalogue, à vérifier" : "recette sourcée"}</small></span><span>{recipe.minutes} min</span></a>)}</div>}
      {tokens.length === 0 && <div className="pantry-hint">Les nouvelles recettes approuvées apparaîtront aussi dans ce moteur après la mise à jour du site.</div>}
    </article>
  </div>;
}
