# Changelog

Toutes les modifications notables de ce projet sont documentées dans ce fichier.
Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et ce projet respecte [Semantic Versioning](https://semver.org/lang/fr/).

## [0.5.0] - 2026-12-29

### Ajouté
- Module d'authentification réutilisable et personnalisable : `AuthForm`, `LoginForm`, `SignupForm`, `ForgotPasswordForm`, `ResetPasswordForm` et `VerifyOtpForm`.
- Gestion complète des requêtes serveur (`endpoint`, `method`, `responseType`: `json | text | empty | raw`, `headers`, `credentials`, `buildPayload`, `extraPayload`, `extractError`, `onSuccess`, `onError`) et validation sécurisée des redirections (`isSafeRedirectUrl`, `executeSafeRedirect`).
- Nouveau composant `OtpInput` segmenté (cases individuelles, avance/retour automatique, navigation clavier, collage intelligent, `one-time-code`, variantes `default | filled | underline`, `mode`, `mask`, `groupSize`, `separator`, `onComplete`, thème `SupaUIProvider` et `classNames`).
- Démonstration interactive `/auth` et routes API de démo (`/api/auth/*`) dans `test-sui`.

### Corrigé
- Préfixage strict `sui:` des classes internes passées via `classNames` dans `AuthForm` (`pr-10`) et `VerifyOtpForm` (`text-center`) pour garantir le rendu sans Tailwind hôte.
- Rejet des caractères de contrôle ASCII dans `isSafeRedirectUrl` et normalisation de l'URL dans `executeSafeRedirect`.
- Filtrage des identifiants JavaScript pointés (ex. `window.location.origin`) dans `scripts/generate-css-candidates.mjs`.

## [0.4.1] - 2026-12-29

### Ajouté
- Configuration SEO, AEO et GEO complète sur `test-sui` (`robots.ts`, `sitemap.ts`, `manifest.ts`, `opengraph-image.tsx`, `llms.txt`, `llms-full.txt`, Schema.org JSON-LD `WebSite`, `SoftwareApplication`, `FAQPage`, `CollectionPage`, `BreadcrumbList`).
- Vérification automatique d'isolation Tailwind CSS dans `.github/workflows/publish.yml` avant publication npm.

### Corrigé
- Remplacement de `npm ci` par `npm install --no-audit --no-fund` dans `.github/workflows/publish.yml` (absence de `package-lock.json` à la racine).
- Correction de l'erreur ESLint `react-hooks/set-state-in-effect` dans `test-sui/app/icons/page.tsx`.
- Filtrage des attributs SVG `d="..."` et des valeurs CSS brutes (`px`, `rem`, etc.) dans `scripts/generate-css-candidates.mjs`.

## [0.4.0] - 2026-12-29

### Ajouté
- Système de personnalisation complet via `SupaUIProvider`, `useSupaUI`, `useComponentDefaults`, `SUPA_UI_PRESETS` et `themeToCssVars`.
- Tokens scopés pour les modes `light`, `dark` et `system` (`[data-sui-theme]`), les rayons (`--sui-radius-*`) et la densité (`--sui-control-*`, `--sui-card-*`).
- Props par défaut globales (`defaults`) et personnalisation par slot (`classNames`, `styles`) sur l'ensemble des composants.
- Nouveau composant `PortalModal` (rendu via portail React, transition fluide du bas vers le haut, héritage du thème à travers le portail, focus trap, `Escape`, `showHandle`) avec la prop `placement` (`"bottom" | "responsive" | "center"`).
- Nouveau composant `Icon` (`icons`, `IconProps`, `IconName`) avec **145 icônes SVG** intégrées, accessibilité automatique et page dédiée `/icons` dans le playground (recherche, taille, épaisseur, copie au clic).
- Customizer de thème interactif dans le playground (`test-sui`) et démonstration `PortalModal` sur `/layouts` > **Create report**.
- Documentation open source : `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, modèles d'issues/PR et workflow CI GitHub Actions.

### Modifié
- Isolation stricte de Tailwind CSS v4 avec le préfixe `sui:` et scoping sous `[data-supa-ui]` afin de garantir zéro interférence avec le projet hôte (`cx()` laisse intactes les classes utilisateur).
- Script `test-sui/scripts/build.mjs` assurant l'installation des dépendances racine (`--include=dev`) et la compilation de `supa-ui` avant `next build` (corrige les déploiements Vercel à la racine `test-sui/`).

### Corrigé
- Correction de la fusion `tailwind-merge` dans `src/lib/cn.ts` pour `text-foreground*` et les tokens de couleur de texte (préserve les classes de taille `text-sm`, etc.).
- Nettoyage des éléments SVG redondants dans `Checkbox`.

## [0.3.0]

- Première version publique : composants UI, layouts, Toastly (toasts, alertes, confirmations).
- Variables CSS préfixées `--sui-*`.
- CSS précompilé (`supa-ui/styles.css`) et tokens Tailwind (`supa-ui/theme.css`).
