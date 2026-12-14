# Architecture

## Vue d'ensemble
public/data.json → source de données statique
src/main.tsx → point d'entrée, providers (React Query)
src/App.tsx → routeur, layout, routes lazy
src/components/ → composants transverses (ErrorBoundary, Loading, NotFound, ThemeToggle, PageError)
src/pages/ → pages Article (liste) et Single (édition)
src/types.ts → types partagés



## Flux de données

1. La route `/` utilise un `loader` React Router qui fetch `/data.json` et valide que la réponse est un tableau.
2. `Article` lit les données via `useLoaderData()` et gère la pagination locale.
3. La route `/single/:id` charge `Single`, qui refetch `/data.json` et retrouve l'article par id.
4. Les erreurs de route sont capturées par `PageError` ; les erreurs de rendu par `ErrorBoundary`.

## Choix techniques

- **React Router data loader** pour le chargement initial de la liste.
- **React Query** est installé et prêt pour un usage futur (non utilisé activement dans les pages actuelles).
- **Lazy loading** des pages pour réduire le bundle initial.
- **TypeScript strict** pour fiabiliser les types de données.