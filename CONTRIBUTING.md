# Contribuer à supa-ui

Merci de votre intérêt pour **supa-ui** ! Ce guide détaille toutes les étapes pour installer le projet, développer, vérifier l'isolation CSS et soumettre une contribution.

## Prérequis

- **Node.js** ≥ 20 (Node 22/24 recommandé)
- **npm** ≥ 10
- **Git**

## Installation locale

1. Forkez le dépôt puis clonez votre fork :

```bash
git clone https://github.com/<votre-utilisateur>/supa-ui.git
cd supa-ui
```

2. Installez les dépendances de la bibliothèque **et** du playground `test-sui` :

```bash
npm install
npm --prefix test-sui install
```

3. Lancez l'environnement de développement (compile la lib puis démarre le playground Next.js sur `http://localhost:3000`) :

```bash
npm run dev
```

## Scripts disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Compile `supa-ui` puis démarre le playground `test-sui` sur le port 3000. |
| `npm run build:lib` | Compile TypeScript (`dist/*.js`, `dist/*.d.ts`) et génère `dist/styles.css`. |
| `npm run build:css` | Régénère les candidats Tailwind préfixés `sui:` et compile `dist/styles.css`. |
| `npm run build` | Compile la bibliothèque puis effectue le build production de `test-sui`. |
| `npm run lint` | Vérifie le typage TypeScript strict (`tsc --noEmit`). |
| `npm pack --dry-run` | Vérifie les fichiers inclus dans le package npm publié. |

## Architecture du dépôt

```text
supa-ui/
├── src/
│   ├── index.ts            # Point d'entrée public (composants, hooks, types)
│   ├── styles.build.css    # Entrée Tailwind CSS v4 (préfixe sui: & reset scopé)
│   ├── theme.css           # Variables de thème --sui-* (light & dark)
│   ├── lib/cn.ts           # cn() (sui: + tailwind-merge) et cx() (classes hôtes)
│   ├── theme/              # SupaUIProvider, presets, types et utilitaires de thème
│   ├── ui/                 # Composants UI (Button, Input, Modal, PortalModal, ...)
│   ├── layout/             # Header, Navbar, Sidebar, Footer, Container, Layout
│   ├── shared/             # PageHeader, EmptyState, LoadingState
│   └── toastly/            # ToastlyProvider, API toastly et types
├── scripts/
│   └── generate-css-candidates.mjs
├── test-sui/               # Playground Next.js utilisé pour tester et démontrer le kit
│   └── scripts/build.mjs   # Pré-build auto de supa-ui (déploiement Vercel)
└── .github/                # CI, publication npm et templates d'issues / PR
```

## Règles d'isolation Tailwind CSS

L'isolation des styles est une garantie centrale de **supa-ui** :

- Toutes les classes internes d'un composant doivent passer par `cn(...)`, qui applique automatiquement le préfixe `sui:` et fusionne via `tailwind-merge`.
- Les classes passées par l'utilisateur (`className` et `classNames`) doivent être assemblées avec `cx(internal, userClassName)` afin de **ne jamais** être préfixées `sui:`.
- Toutes les variables CSS personnalisées doivent commencer par `--sui-`.
- Aucune règle CSS ne doit cibler globalement `html`, `body` ou des classes génériques (`.container`, etc.) : tout reset ou animation doit être scopé sous `[data-supa-ui]`.
- Les classes Tailwind doivent rester **statiques** (pas de concaténation dynamique comme `` `bg-${color}` ``) afin que `scripts/generate-css-candidates.mjs` puisse les détecter.

## Ajouter ou modifier un composant

1. Créez une branche depuis `main` :

```bash
git checkout -b feat/mon-composant
```

2. Ajoutez `"use client";` en haut du composant s'il utilise des hooks ou le contexte de thème.
3. Supportez la personnalisation :
   - lire les valeurs par défaut via `useComponentDefaults(...)` et ajouter la clé dans `src/theme/types.ts` ;
   - exposer `className`, `style`, `classNames` et `styles` (slots typés) ;
   - utiliser les tokens CSS (`--sui-radius-*`, `--sui-control-*`, etc.) plutôt que des valeurs figées.
4. Exportez le composant et ses types depuis `src/index.ts`.
5. Ajoutez une démonstration dans `test-sui/` (`app/page.tsx` ou `app/layouts/page.tsx`).
6. Vérifiez que tout compile et reste isolé :

```bash
npm run lint
npm run build:lib
npm run build
```

7. Assurez-vous que `npm pack --dry-run` ne contient que les fichiers attendus (`dist/`, `src/theme.css`, `README.md`, `LICENSE`, `CHANGELOG.md`).

## Conventions de commits

Nous suivons [Conventional Commits](https://www.conventionalcommits.org/) :

- `feat:` nouvelle fonctionnalité ou nouveau composant
- `fix:` correction de bug
- `docs:` documentation (`README.md`, `CONTRIBUTING.md`, etc.)
- `style:` ajustements visuels ou de formatage sans changement fonctionnel
- `refactor:` refactorisation interne
- `chore:` maintenance, dépendances, CI

Exemple : `feat(portal-modal): add placement prop for desktop bottom-docking`

## Processus de Pull Request

1. Poussez votre branche sur votre fork et ouvrez une Pull Request vers `main`.
2. Remplissez la checklist du modèle de PR.
3. Vérifiez que la workflow CI (`ci.yml`) est verte.
4. Décrivez clairement le changement (ajoutez une capture d'écran ou un GIF pour toute modification visuelle).

## Signaler un bug ou proposer une idée

- **Bug** : ouvrez une issue avec le modèle [Rapport de bug](./.github/ISSUE_TEMPLATE/bug_report.yml).
- **Idée / amélioration** : ouvrez une issue avec le modèle [Demande de fonctionnalité](./.github/ISSUE_TEMPLATE/feature_request.yml).

## Code de conduite & Sécurité

- Merci de respecter notre [Code de conduite](./CODE_OF_CONDUCT.md).
- Pour signaler une vulnérabilité, suivez les instructions dans [SECURITY.md](./SECURITY.md).
