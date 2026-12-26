# Air Fryer Passion — mise en ligne depuis GitHub

Ce ZIP contient une copie du code du site au 26 décembre 2026, ses images, 100 fiches de l'ancien catalogue, 3 fiches initiales et une exportation de 8 recettes ajoutées dans la base du site. Les 8 recettes figurent dans `data/recettes-publiees-export.json` et dans le fichier SQL `deploiement/01-schema-et-recettes.sql`. Aucune adresse de la newsletter n'a été exportée.

**GitHub conserve le code ; le site doit être hébergé par Cloudflare Workers.** GitHub Pages seul ne peut pas exécuter ce site : les fiches publiées et le formulaire newsletter utilisent une base Cloudflare D1. Cette procédure crée une **nouvelle copie indépendante**. Elle ne modifie pas le site ChatGPT Sites déjà en ligne.

## Préparation

Utilisez un ordinateur avec Git et Node.js 22.13 ou plus récent. Il vous faut un compte GitHub et un compte Cloudflare.

1. Téléchargez puis **décompressez** le ZIP. Sur GitHub, il faut envoyer les fichiers décompressés, pas déposer le ZIP comme un seul fichier.
2. Dans Cloudflare, créez une base D1 nommée `air-fryer-passion` et copiez son identifiant UUID.
3. Ouvrez `wrangler.jsonc` et remplacez uniquement la valeur `00000000-0000-4000-8000-000000000000` de `database_id` par cet UUID. Si vous choisissez un autre nom pour la base, modifiez aussi `database_name`.
4. Dans un terminal ouvert dans le dossier décompressé, importez le schéma et les 8 recettes publiques **une seule fois** :

```bash
npm ci
npm run build
npx wrangler login
npx wrangler d1 execute DB --remote --file=deploiement/01-schema-et-recettes.sql --config wrangler.jsonc
```

Le fichier SQL crée aussi la table newsletter, vide. Ne l'importez pas de nouveau dans une base déjà utilisée.

## Envoyer le code sur GitHub

Sur GitHub, créez un dépôt **vide**, par exemple `air-fryer-passion`, sans cocher la création automatique d'un README. Dans le dossier décompressé, lancez :

```bash
git init
git branch -M main
git add .
git commit -m "Initial Air Fryer Passion"
git remote add origin https://github.com/VOTRE_COMPTE/air-fryer-passion.git
git push -u origin main
```

Remplacez `VOTRE_COMPTE` par votre identifiant GitHub. GitHub Desktop peut également créer le dépôt à partir du dossier décompressé et le publier. Le dossier `node_modules` et la compilation `dist` sont exclus par `.gitignore`.

## Publier le site avec Cloudflare

1. Dans Cloudflare, ouvrez **Workers & Pages**, puis **Create application** et choisissez **GitHub**. Autorisez l'accès au dépôt et sélectionnez `air-fryer-passion`.
2. Nommez le Worker **air-fryer-passion**, comme dans `wrangler.jsonc`. Choisissez la branche de production `main` et la racine du projet `/`.
3. Renseignez la commande de build : `npm ci && npm run build`.
4. Renseignez la commande de déploiement : `npx wrangler deploy --config wrangler.jsonc`.
5. Lancez **Save and Deploy**. Cloudflare fournira une adresse `workers.dev`. Ouvrez la page d'accueil, une fiche de recette, les outils et le formulaire newsletter pour vérifier le nouveau site.

Les prochains commits envoyés sur `main` déclencheront les builds Cloudflare si la liaison GitHub est active.

## Ce qui ne se transfère pas automatiquement

- **Agent quotidien** : l'automatisation de 9 h reste liée au site ChatGPT Sites d'origine. Elle ne publiera pas dans cette nouvelle copie. L'endpoint `/mcp` est désactivé dans ce ZIP, car l'identité propriétaire injectée par ChatGPT Sites n'existe pas sur Cloudflare. Il faudra une authentification adaptée et une nouvelle connexion de l'agent avant de déplacer la publication quotidienne.
- **Newsletter** : le formulaire pourra enregistrer de nouvelles inscriptions dans la nouvelle base D1. Aucun service d'envoi n'est branché. Les inscrits de la base d'origine ne sont pas inclus.
- **Recettes** : les 100 anciennes fiches gardent leur mention « Ancien catalogue » et leurs réglages non vérifiés. Les 8 fiches publiques exportées sont celles présentes au 26 décembre 2026. La nouvelle copie ne se synchronise pas avec les futures publications de l'ancien site.
- **Accès** : une adresse `workers.dev` est publique tant qu'aucune restriction Cloudflare Access n'est configurée. Le contrôle d'accès du site ChatGPT Sites d'origine n'est pas transféré.

Sources de procédure : [GitHub — ajouter du code existant](https://docs.github.com/fr/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github), [Cloudflare — lier GitHub à Workers](https://developers.cloudflare.com/workers/ci-cd/builds/), [Cloudflare — importer dans D1](https://developers.cloudflare.com/d1/best-practices/import-export-data/).
