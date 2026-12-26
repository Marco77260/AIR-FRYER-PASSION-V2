# Air Fryer Passion — version Netlify

Cette archive contient le **code source** du site pour un dépôt GitHub relié à Netlify. Lisez [DEPLOIEMENT_NETLIFY.md](DEPLOIEMENT_NETLIFY.md) avant de remplacer les fichiers du dépôt.

- Site statique Next.js : `npm run build` génère `out/` ; `netlify.toml` configure la compilation et la publication.
- Pages de 109 recettes uniques : 100 fiches de l’ancien catalogue dont 2 remplacées par une recette publiée, 8 fiches exportées et 3 fiches initiales. Les archives portent une mention explicite « à vérifier ».
- Recherche, filtres, calculateur, recherche d’ingrédients et animation au défilement dans le navigateur.
- Formulaire newsletter prévu pour Netlify Forms. **Aucun envoi de newsletter n’est configuré.** Les adresses de la base ChatGPT Sites d’origine ne figurent pas dans cette archive.
- Les nouvelles recettes approuvées sont ajoutées au fichier `data/recettes-publiees-export.json`, puis publiées par un commit ou une pull request fusionnée par vous. Un même slug remplace l’ancienne fiche.
- L’agent ChatGPT et le site ChatGPT Sites d’origine ne sont pas connectés à cette copie Netlify. Le dépôt privé de travail de l’agent reste séparé.

Le dossier `out/` et les dépendances `node_modules/` sont créés pendant le build et exclus du ZIP. N’envoyez pas le ZIP comme un seul fichier à GitHub : décompressez-le d’abord.
