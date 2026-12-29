## Résumé

Décrivez brièvement le changement et la raison (liez l'issue correspondante si applicable : `Closes #...`).

## Type de changement

- [ ] `feat:` nouvelle fonctionnalité ou nouveau composant
- [ ] `fix:` correction de bug
- [ ] `docs:` documentation
- [ ] `refactor:` refactorisation sans changement fonctionnel
- [ ] `chore:` maintenance / CI / dépendances

## Checklist

- [ ] `npm run lint` passe sans erreur
- [ ] `npm run build:lib` et `npm run build` passent sans erreur
- [ ] Les styles internes utilisent uniquement le préfixe `sui:` via `cn()`, des variables `--sui-*` et `[data-supa-ui]` (classes utilisateur via `cx()`)
- [ ] Le composant supporte `SupaUIProvider` (`useComponentDefaults`) et les slots `classNames` / `styles` si applicable
- [ ] Le playground `test-sui` a été mis à jour pour démontrer le changement (si applicable)
- [ ] `CHANGELOG.md` ou la documentation a été mis à jour si nécessaire

## Captures d'écran (optionnel)

Ajoutez une capture ou un GIF pour toute modification visuelle.
