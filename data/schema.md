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
        "tag": "lancement | recherche | business"
      }
    ],
    "cyber": [ "... même structure ..." ],
    "ia_cyber_risques": [ "... même structure ..." ]
  }
}
```

Catégories valides : `ia`, `cyber`, `ia_cyber_risques`.

## Politique de sauvegarde / archivage

- Chaque jour = un fichier JSON immuable, jamais réécrit ni supprimé : l'historique Git complet sert de sauvegarde des anciens articles.
- `data/index.json` est le seul fichier mis à jour chaque jour (ajout d'une entrée).
- Aucune suppression automatique : si le dépôt grossit trop à terme, on pourra regrouper les éditions de plus de 6 mois dans des fichiers mensuels (`data/articles/2026-06.json`), mais rien n'est supprimé.
