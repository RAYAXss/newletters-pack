# Schéma des données

## `data/index.json`
Liste de toutes les éditions (jours) disponibles, la plus récente en premier.

```json
{
  "editions": [
    { "date": "2026-12-18", "headline_count": 9 }
  ]
}
```

## `data/articles/YYYY-MM-DD.json`
Une édition quotidienne.

```json
{
  "date": "2026-12-18",
  "generated_at": "2026-12-18T07:00:00Z",
  "categories": {
    "ia": [
      {
        "title": "Titre de l'article",
        "summary": "Résumé en 1-2 phrases",
        "source": "Nom du média",
        "url": "https://...",
        "published": "2026-12-18",
        "tag": "lancement | recherche | business",
        "body": [
          { "type": "paragraph", "text": "Paragraphe de contexte." },
          { "type": "heading", "text": "Sous-titre optionnel" },
          { "type": "video", "embed_url": "https://www.youtube.com/embed/VIDEO_ID", "caption": "Légende optionnelle" },
          { "type": "diagram", "svg": "<svg>...</svg>", "caption": "Légende du schéma" },
          { "type": "image", "url": "https://...", "alt": "texte alternatif", "caption": "Légende optionnelle" }
        ]
      }
    ],
    "cyber": [ "... même structure ..." ],
    "ia_cyber_risques": [ "... même structure ..." ],
    "rgpd": [ "... même structure ..." ]
  }
}
```

Catégories valides : `ia`, `cyber`, `ia_cyber_risques`, `rgpd`.

### Ce que couvre `ia_cyber_risques`

Pas seulement les cyberattaques assistées par IA : toute actu sur les **risques posés par l'IA elle-même et la réponse qu'on y apporte** — procès et actions en justice contre des entreprises d'IA, régulation/lois sur la sécurité de l'IA, incidents de sécurité impliquant des agents ou modèles IA, auto-amélioration récursive, usages dangereux détournés (armes, désinformation), ainsi que les attaques assistées par IA et les incidents touchant des partenaires/fournisseurs d'IA. Un procès d'État contre des entreprises d'IA pour risques de sécurité, par exemple, va ici — pas dans `ia`.

### Ce que couvre `rgpd`

Tout ce qui touche à la protection des données personnelles : sanctions et décisions de la CNIL ou d'autres autorités de protection des données (CNIL, EDPB, autorités homologues hors UE), amendes RGPD, nouvelles règles ou jurisprudences sur la vie privée et les données personnelles, plaintes ou actions collectives liées aux données, fuites de données qualifiées de violation RGPD. Si une fuite de données est d'abord une faille technique, elle va dans `cyber` ; si l'angle de l'actu est la conformité/sanction RGPD, elle va ici. Un sujet peut légitimement être mentionné dans les deux avec un angle différent.

### Éviter les doublons avec les archives

Avant de rédiger une édition, il faut jeter un oeil aux éditions précédentes (quelques jours en arrière suffisent, via `data/index.json` puis `data/articles/<date>.json`) : si un sujet a déjà été couvert et qu'il n'y a pas de développement nouveau, on ne le republie pas. En revanche, si une actu déjà couverte a une vraie suite (nouvelle décision de justice, nouveau chiffre, rebondissement), on peut la republier avec un titre qui indique clairement l'évolution (ex: "Suite de l'affaire X : ...").

### Le champ `body` (page article dédiée)

Chaque titre s'ouvre sur sa propre page (`article.html?d=<date>&c=<catégorie>&i=<index>`), qui affiche `body` s'il est présent, sinon retombe sur `summary`. `body` est une liste de blocs, dans l'ordre d'affichage :

- `paragraph` — texte simple (`text`).
- `heading` — sous-titre (`text`).
- `video` — vidéo intégrée. `embed_url` doit être une URL d'intégration (ex: `https://www.youtube.com/embed/<id>`), jamais un lien de page classique. N'ajouter une vidéo que si elle existe réellement et est directement pertinente — ne jamais inventer d'URL.
- `diagram` — schéma dessiné en SVG inline (`svg`), sans dépendance externe (pas de librairie type Mermaid chargée depuis un CDN, le réseau de l'environnement ne le permet pas forcément). À utiliser pour illustrer un mécanisme (chaîne d'attaque, architecture, flux de données...).
- `image` — image hébergée ailleurs (`url`, `alt`), à n'utiliser que pour des images dont la source/licence est claire.

Tous les blocs ont un `caption` optionnel. Si un article ne justifie ni vidéo ni schéma, `body` ne contient que des `paragraph`/`heading` — ce n'est pas une obligation d'en ajouter à chaque fois.

## Politique de sauvegarde / archivage

- Chaque jour = un fichier JSON immuable, jamais réécrit ni supprimé : l'historique Git complet sert de sauvegarde des anciens articles.
- `data/index.json` est le seul fichier mis à jour chaque jour (ajout d'une entrée).
- Aucune suppression automatique : si le dépôt grossit trop à terme, on pourra regrouper les éditions de plus de 6 mois dans des fichiers mensuels (`data/articles/2026-06.json`), mais rien n'est supprimé.
