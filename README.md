# CineFlux

**Le générateur de vidéo IA... sans IA !**

CineFlux transforme des prompts en scènes animées directement dans le navigateur, sans modèle distant ni API vidéo nécessaire.

## CineFlux Core 1.1

- français + anglais et synonymes
- sujets, actions et émotions
- météo, lumière et moments de la journée
- caméra, mouvements et styles cinématographiques
- relations spatiales et négations
- découpage en scènes et durée
- continuité de contexte
- apprentissage local du lexique dans IndexedDB

## Validation

Le moteur passe les tests automatisés et un entraînement/benchmark synthétique multi-variantes de plus de 160 000 prompts, complété par un corpus riche dédié au texte affiché, aux couleurs et aux positions. Les seuils de CI exigent désormais au moins 99 % d’alignement sur ces contrôles.

Ces métriques évaluent la compréhension symbolique et ne constituent pas une comparaison vidéo directe avec un modèle génératif commercial.

## Lancer

npm start

Puis ouvre http://localhost:3000.

## Tests

npm test
npm run train

## Déploiement

Compatible Railway via npm start. Endpoint de santé : /health.
