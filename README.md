# CineFlux

**Le générateur de vidéo IA... sans IA !**

CineFlux transforme des prompts en scènes animées directement dans le navigateur, sans modèle distant ni API vidéo nécessaire.

## CineFlux Core 1.0

- français + anglais et synonymes
- sujets, actions et émotions
- météo, lumière et moments de la journée
- caméra, mouvements et styles cinématographiques
- relations spatiales et négations
- découpage en scènes et durée
- continuité de contexte
- apprentissage local du lexique dans IndexedDB

## Validation

Le moteur passe 12 tests automatisés et un benchmark de 1 000 prompts synthétiques, avec 100 % de couverture des dimensions sujet/action/temps/caméra sur ce benchmark.

Le corpus de validation contient 53 760 prompts, soit 215 040 contrôles, avec 97,17 % de détection des attributs attendus.

Ces métriques évaluent la compréhension symbolique et ne constituent pas une comparaison vidéo directe avec un modèle génératif commercial.

## Lancer

npm start

Puis ouvre http://localhost:3000.

## Tests

npm test
npm run train

## Déploiement

Compatible Railway via npm start. Endpoint de santé : /health.
