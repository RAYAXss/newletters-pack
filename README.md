# Veille IA & Cyber

Site statique qui répertorie chaque jour les gros titres IA / cybersécurité / risques liés à l'IA, classés par catégorie, avec un historique archivé.

## Structure

- `index.html` — page du jour (dernière édition)
- `archive.html` — liste des éditions passées, consultables une par une
- `css/style.css`, `js/app.js`, `js/archive.js` — front-end statique, sans dépendance
- `data/index.json` — index de toutes les éditions (la plus récente en premier)
- `data/articles/YYYY-MM-DD.json` — une édition par jour (voir `data/schema.md`)

## Mise à jour quotidienne

Une tâche planifiée (côté Claude) s'exécute chaque jour :
1. recherche les principales actus IA, cybersécurité et risques IA×cyber ;
2. écrit un nouveau fichier `data/articles/<date>.json` ;
3. met à jour `data/index.json` ;
4. commit + push sur la branche du site ;
5. envoie un résumé par e-mail à l'adresse configurée.

Aucun fichier d'édition n'est jamais supprimé ni réécrit : l'historique Git sert de sauvegarde complète des anciens articles.

## Hébergement

Site 100% statique (HTML/CSS/JS + JSON), déployable tel quel sur GitHub Pages.
