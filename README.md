# CineFlux

Studio vidéo IA expérimental d’Appl’IA.

## Bêta actuelle

La branche `beta/cineflux-v9` contient :

- une interface CineFlux autonome dans `index.html`
- le moteur Veo V9 enrichi : vocabulaire FR/EN, synonymes, émotions, actions, caméra, styles cinématographiques et relations spatiales
- apprentissage local dans le navigateur via IndexedDB
- pré-entraînement local renforcé et entraînement manuel étendu
- endpoint de santé `/health`
- runtime Node sans dépendance externe, compatible Railway

## Lancer localement

```bash
npm start
```

Puis ouvre `http://localhost:3000`.

## Déploiement

Railway peut démarrer directement le projet avec `npm start`.

## Statut

Cette version reste en **bêta** sur sa branche dédiée. Elle n’est pas publiée sur `main` tant qu’elle n’a pas été validée.
