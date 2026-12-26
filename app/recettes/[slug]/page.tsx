import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock3, Thermometer, ChefHat, BookOpen } from "lucide-react";
import { allRecipes, recipeBySlug } from "@/lib/recipes";
import { recipeVisual } from "@/data/recipe-visuals";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allRecipes().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await recipeBySlug(slug);
  return { title: item ? `${item.title} | Air Fryer Passion` : "Recette introuvable", description: item?.summary };
}

export default async function RecipeDetail({ params }: Props) {
  const { slug } = await params;
  const item = await recipeBySlug(slug);
  if (!item) notFound();
  return <>
    <section className="detail-hero"><div className="shell detail-shell"><div className="detail-intro"><a className="back-link" href="/#recettes">Retour aux recettes</a><span className="eyebrow">{item.category} · {item.status === "archive" ? "ANCIEN CATALOGUE" : "RECETTE DOCUMENTÉE"}</span><h1>{item.title}</h1><p>{item.summary}</p><div className="detail-chips"><span><Clock3 size={19} /> {item.minutes} min indicatives</span><span><Thermometer size={19} /> {item.ovenTemperature} °C</span>{item.coreTemperature && <span><ChefHat size={19} /> {item.coreTemperature} °C à cœur</span>}</div></div>{item.status !== "archive" && <figure className="detail-visual"><img src={recipeVisual(item.slug, item.category)} alt="" /><figcaption>Visuel d’inspiration · le plat de cette fiche n’a pas été photographié.</figcaption></figure>}</div></section>
    <div className="shell detail-content">
      <div className="ingredients-panel"><span className="eyebrow">SUR LE PLAN DE TRAVAIL</span><h2>Ingrédients</h2><ul>{item.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}</ul><div className="detail-note"><BookOpen size={22} /><span>Le temps varie selon votre appareil, la taille des morceaux et la quantité chargée.</span></div></div>
      <div className="preparation-panel"><span className="eyebrow">PAS À PAS</span><h2>Préparation</h2><ol>{item.steps.map((step, index) => <li key={index}><span className="step-number">{index + 1}</span><p>{step}</p></li>)}</ol><div className="sources-panel">{item.status === "archive" ? <><h3>Recette de l’ancien catalogue · à vérifier</h3><p>{item.verificationNote}</p><p className="source-caveat">Ne vous fiez pas uniquement à la durée indiquée. Respectez la notice de votre appareil et vérifiez la cuisson à cœur des viandes et poissons au thermomètre.</p></> : <><h3>Comment cette recette a été vérifiée</h3><p>{item.verificationNote}</p><p className="source-caveat">Vérification documentaire ; recette non testée en cuisine.</p><ul>{item.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul></>}</div></div>
    </div>
  </>;
}
