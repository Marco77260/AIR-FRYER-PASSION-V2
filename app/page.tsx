import { CheckCircle2, Clock3 } from "lucide-react";
import { RecipeExplorer } from "@/components/recipe-explorer";
import { allRecipes } from "@/lib/recipes";
import { KitchenTools } from "@/components/kitchen-tools";
import { ScrollStory } from "@/components/scroll-story";
import { NewsletterForm } from "@/components/newsletter-form";

const books = [
  { title: "La Bible des 1000 recettes Air Fryer", subtitle: "Le grand livre illustré pour explorer toutes vos envies Air Fryer.", image: "/livre-1000-recettes.webp", asin: null, featured: true },
  { title: "Air Fryer spécial étudiant · 85 recettes", subtitle: "Des recettes ultra faciles et pas chères pour le quotidien.", image: "/livre-etudiant-85.webp", asin: "B0F6CBZ145", featured: false },
  { title: "Air Fryer spécial étudiant · 80 recettes", subtitle: "Des repas rapides et économiques, prêts à essayer.", image: "/livre-etudiant-80.webp", asin: "B0G1KLRYTL", featured: false },
];

export default async function Home() {
  const items = allRecipes();
  return <>
    <section className="hero"><div className="shell hero-grid">
      <div className="hero-text"><span className="eyebrow hero-eyebrow">AIR FRYER PASSION · RECETTES & LIVRES</span>
        <h1>Qu’est-ce qu’on cuisine <em>ce soir&nbsp;?</em></h1>
        <p>Des idées simples, des plats qui donnent envie et des repères de cuisson à consulter avant de lancer votre Air Fryer.</p>
        <div className="hero-actions"><a className="button button-light" href="#recettes">Trouver une recette</a><a className="text-link" href="#animation">Voir l’animation</a></div>
        <div className="hero-proof"><span><CheckCircle2 size={17} /> Sources citées sur les fiches documentées</span><span><Clock3 size={17} /> Temps à adapter à votre appareil</span></div>
      </div>
      <div className="hero-visual"><img src="/editorial-hero.webp" alt="Table garnie de poulet, frites, légumes et saumon, visuel d’inspiration" /><span>Des idées pour tous les jours</span></div>
    </div></section>

    <section className="recipes-section section-pad" id="recettes"><div className="shell"><div className="section-heading"><div><span className="eyebrow">LE CARNET DE RECETTES</span><h2>Une envie, une recette.</h2><p>Recherchez un ingrédient ou parcourez les catégories. Les fiches documentées et l’ancien catalogue sont clairement distingués.</p></div></div><RecipeExplorer items={items} /></div></section>

    <ScrollStory />

    <section className="tools-section section-pad" id="outils"><div className="shell"><div className="section-heading"><div><span className="eyebrow">DES REPÈRES UTILES</span><h2>Votre cuisine, vos réponses.</h2><p>Un réglage de four à adapter ? Quelques ingrédients au réfrigérateur ? Commencez ici.</p></div></div><KitchenTools recipes={items} /></div></section>

    <section className="method-section section-pad" id="methode"><div className="shell method-grid"><div className="method-intro"><span className="eyebrow">LES BONS GESTES</span><h2>La cuisson se joue dans les détails.</h2><p>Les réglages proposés sont des points de départ. Le panier, la taille des aliments et le modèle changent le résultat : observez et ajustez.</p><a className="button button-dark" href="#recettes">Choisir une recette</a></div><div className="method-steps"><article><span className="step-icon">Air</span><div><h3>Laissez circuler l’air</h3><p>Disposez les aliments sans trop remplir le panier. Faites plusieurs fournées si nécessaire.</p></div></article><article><span className="step-icon">Mi</span><div><h3>Retournez au bon moment</h3><p>Secouez les frites ou retournez les morceaux pour une coloration plus régulière.</p></div></article><article><span className="step-icon">°C</span><div><h3>Vérifiez à cœur</h3><p>Pour la volaille, contrôlez la partie la plus épaisse au thermomètre ; les minutes seules ne suffisent pas.</p></div></article><p className="method-source">Repères de sécurité : <a href="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures" target="_blank" rel="noopener noreferrer">FoodSafety.gov</a>.</p></div></div></section>

    <section className="books-section section-pad" id="livres"><div className="shell"><div className="section-heading"><div><span className="eyebrow">POUR ALLER PLUS LOIN</span><h2>Vos trois livres Air Fryer</h2><p>Découvrez les couvertures originales de vos livres. Les deux éditions étudiantes mènent à leur fiche Amazon.</p></div></div><div className="books-grid">{books.map((book) => <article className={`book-card ${book.featured ? "featured-book" : ""}`} key={book.image}><div className="real-book-art"><img src={book.image} alt={`Couverture de ${book.title}`} /></div><div className="book-info"><span className="eyebrow">LIVRE DE RECETTES</span><h3>{book.title}</h3><p>{book.subtitle}</p>{book.asin ? <><small>ASIN : {book.asin}</small><a className="button button-outline" href={`https://www.amazon.fr/dp/${book.asin}`} target="_blank" rel="noopener noreferrer">Voir la fiche Amazon</a></> : <span className="book-awaiting-link">Lien du livre à ajouter</span>}</div></article>)}</div><div className="book-gallery"><div><span className="eyebrow">APERÇU DU LIVRE</span><h3>La Bible des 1000 recettes Air Fryer</h3><p>Un extrait visuel du livre, avec des idées pour le petit-déjeuner, les snacks et les plats du quotidien.</p></div><figure><img src="/book-chaussons.webp" alt="Chaussons aux pommes présentés dans le livre" /><figcaption>Chaussons aux pommes</figcaption></figure><figure><img src="/book-boulettes.webp" alt="Boulettes à la sauce tomate présentées dans le livre" /><figcaption>Boulettes sauce tomate</figcaption></figure><figure><img src="/book-poisson.webp" alt="Poisson à la tapenade présenté dans le livre" /><figcaption>Poisson à la tapenade</figcaption></figure></div></div></section>

    <section className="newsletter-section section-pad" id="newsletter"><div className="shell newsletter-grid"><div className="newsletter-intro"><span className="eyebrow">LA LETTRE AIR FRYER PASSION</span><h2>De nouvelles idées dans votre boîte mail.</h2><p>Recettes, repères pratiques et nouvelles des livres : inscrivez-vous pour être informé du lancement de la newsletter.</p><div className="newsletter-deco" aria-hidden="true"><span>Une pincée d’idées</span><span>Un peu de croustillant</span><span>Beaucoup de plaisir</span></div></div><NewsletterForm /></div></section>

    <section className="closing-section"><div className="shell closing-grid"><div><span className="eyebrow">À VOTRE RYTHME</span><h2>Une idée, puis la suivante.</h2><p>Explorez les recettes et revenez découvrir les nouvelles publications et leurs sources.</p></div><a className="button button-light" href="#recettes">Parcourir les recettes</a></div></section>
  </>;
}
