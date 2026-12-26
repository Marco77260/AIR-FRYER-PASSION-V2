import type { Metadata } from "next";

export const metadata: Metadata = { title: "Confidentialité et newsletter | Air Fryer Passion" };

export default function Confidentialite() {
  return <section className="privacy-page shell"><a className="back-link" href="/#newsletter">Retour à la newsletter</a><span className="eyebrow">VOS DONNÉES</span><h1>Confidentialité et newsletter</h1>
    <p>Air Fryer Passion recueille votre adresse email uniquement si vous demandez à recevoir les nouveautés : recettes, conseils et livres. L’accord est donné par une case non cochée par défaut, et sa date est conservée.</p>
    <p>Les inscriptions sont reçues et conservées dans Netlify Forms, avec leur date de soumission et le choix de consentement. Aucun service d’envoi d’emails n’est relié pour le moment et aucune newsletter n’est actuellement expédiée. Votre adresse n’est pas vendue.</p>
    <p>Pour retirer votre inscription ou demander l’accès, la correction ou la suppression de vos données, écrivez à <a href="mailto:montbrunelise@gmail.com">montbrunelise@gmail.com</a>. Cette adresse sert de contact public pour Air Fryer Passion.</p>
    <p>Avant le lancement d’un service d’envoi, les modalités de confirmation, de conservation des données et de désinscription dans chaque email seront précisées sur cette page.</p>
  </section>;
}
