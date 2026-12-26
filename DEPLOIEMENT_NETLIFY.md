# Corriger le déploiement Netlify — Air Fryer Passion

## Pourquoi le déploiement a échoué

Le `package.json` présent dans le dépôt Netlify appelait `scripts/run-framework.mjs`, absent de ce dépôt. Ce fichier figurait pourtant dans l’ancien ZIP. Cette version l’élimine et utilise directement Next.js. L’ancienne source était conçue pour Cloudflare Workers et D1 : ajouter uniquement le script manquant n’aurait pas transféré cette base vers Netlify.

## Mettre cette version dans GitHub

1. Sur votre ordinateur, téléchargez et décompressez le ZIP. Vous devez voir `package.json`, `netlify.toml`, `app/`, `components/`, `data/` et `public/` **à la racine** du dossier décompressé.
2. Ouvrez GitHub Desktop et clonez **le dépôt exact relié à votre site Netlify**. Vérifiez le nom du dépôt dans Netlify > Site configuration > Build & deploy > Continuous deployment, ou dans l’onglet Deploys.
3. Dans GitHub Desktop, sélectionnez la branche de production affichée dans Netlify. Votre capture montrait `principal` : si c’est toujours la branche de production, utilisez `principal` et pas `main`.
4. Ouvrez le dossier local du dépôt et faites une copie de sauvegarde **hors du dépôt**. Remplacez son ancien contenu par **le contenu décompressé** de ce ZIP, pas par le ZIP lui-même ni par un dossier supplémentaire. Gardez uniquement le dossier caché `.git` du dépôt local : ne le supprimez pas. Supprimez les anciens fichiers du site qui ne figurent plus dans cette version, notamment `app/api/`, `app/mcp/`, `db/`, `worker/` et `wrangler.jsonc`.
5. Dans GitHub Desktop, vérifiez la liste des fichiers ajoutés, modifiés et supprimés. Validez un commit, puis cliquez **Push origin**. Cette action met à jour la branche reliée à Netlify et déclenche un déploiement.

Si vous créez plutôt un nouveau dépôt, reliez ce dépôt au site Netlify ou créez un nouveau site Netlify à partir de ce dépôt. Le kit de mission de l’agent est un dépôt **distinct**, privé et non relié à Netlify.

## Vérifier Netlify

- Le fichier `netlify.toml` fixe la commande à `npm run build`, le dossier de publication à `out` et Node à la version 22. La racine du site doit être celle où se trouve `package.json` ; ne configurez pas un sous-dossier supplémentaire.
- Dans Netlify > Deploys, ouvrez le dernier déploiement et attendez « Published ». Si l’ancien réglage persiste, vérifiez Site configuration > Build & deploy > Build settings : commande `npm run build`, dossier de publication `out`, branche `principal` ou la branche que vous avez choisie.
- Si nécessaire, utilisez **Trigger deploy > Clear cache and deploy site**. Lisez le premier message d’erreur du journal si cela échoue.
- Testez l’accueil, une fiche de recette, la recherche d’ingrédients, le calculateur, l’animation et la page Confidentialité.

## Newsletter et mises à jour éditoriales

Dans Netlify, activez la détection des formulaires si elle est désactivée. Après le premier déploiement, vérifiez que le formulaire `air-fryer-passion-newsletter` apparaît dans **Forms**. Faites une inscription d’essai avec votre propre adresse et contrôlez que l’enregistrement apparaît, puis supprimez ce test. Netlify Forms recueille les demandes ; aucun service d’envoi n’est connecté. Pour un retrait de consentement, le site affiche `montbrunelise@gmail.com` et vous retirez l’entrée dans Netlify Forms.

Une recette approuvée peut être ajoutée dans `data/recettes-publiees-export.json` avec les champs des recettes existantes. Relancez le build et vérifiez sa page avant de fusionner la pull request. Ne publiez pas une recette non validée. Les nouvelles pages apparaissent uniquement après le prochain déploiement GitHub/Netlify. Les brouillons de newsletter restent dans le dépôt privé de l’agent jusqu’à votre accord ; aucun mail ne part de ce site.

Cette copie est indépendante du site hébergé par ChatGPT Sites. Ni ses abonnés, ni ses futures recettes, ni son agent ne se synchronisent automatiquement avec Netlify.
