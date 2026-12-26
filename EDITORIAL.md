# Air Fryer Passion — publication éditoriale

Dans cette copie destinée à un hébergement externe, l'endpoint de publication MCP est désactivé. La routine ci-dessous décrit le site ChatGPT Sites d'origine ; elle ne se transfère pas automatiquement à la nouvelle copie GitHub/Cloudflare.

Le site affiche trois fiches initiales sourcées et les 100 recettes de l'ancienne version dans le catalogue avec le badge « Ancien catalogue ». Ces 100 fiches sont consultables, mais leurs réglages ne sont pas validés. Une publication quotidienne vérifiée peut remplacer une fiche d'archive portant le même slug.

## Routine quotidienne

1. Lire `list_published_recipes`, puis `list_recipe_ideas` pour sélectionner une idée de l'ancien catalogue. Éviter les doublons de sujet, pas seulement de titre.
2. Préparer au plus une recette originale en français. Rechercher au moins deux sources indépendantes sur le réglage de l'Air Fryer et, pour les protéines animales, la température à cœur. Privilégier les autorités sanitaires et les notices de fabricants ; vérifier la page source actuelle.
3. Comparer les quantités, la découpe et le modèle aux recommandations. Une durée n'est qu'un point de départ. Mentionner le thermomètre et éviter toute promesse « testé en cuisine » sans test réel.
4. Si les sources se contredisent, sont inaccessibles ou ne permettent pas une recette sûre, ne pas publier. Expliquer le blocage dans le rapport.
5. Appeler `publish_verified_recipe` une seule fois après contrôle. Lire de nouveau `list_published_recipes` pour confirmer la présence du lien ; si une erreur ou une incertitude survient, ne pas réessayer à l'aveugle.
6. Faire un compte rendu en français : lien de la recette et résumé des vérifications, ou absence de publication et raison ; signaler les incidents observés. Ne pas inventer de statistiques de trafic ou de vente.

## Accès

L'écriture MCP est réservée à l'adresse du propriétaire reconnue par Sites et conservée dans la variable secrète `EDITOR_EMAIL`. Le Site reste privé jusqu'à un changement d'audience demandé par son propriétaire. Les liens Amazon utilisent les deux ASIN communiqués ; aucun tag d'affiliation n'est installé. Le livre de 1000 recettes attend son ASIN.

## Newsletter

Le formulaire enregistre l'adresse, le texte et la date du consentement dans D1. La case est décochée par défaut. Un jeton conservé dans le navigateur permet de retirer l'inscription ; la même demande peut être faite par email à l'adresse de contact publique affichée sur la page Confidentialité. Aucun service d'envoi n'est relié, aucun email automatique n'est expédié et les adresses ne doivent pas être utilisées pour une campagne avant la mise en place d'une confirmation et d'un lien de désinscription dans chaque email.
