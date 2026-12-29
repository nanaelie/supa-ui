# supa-ui

[![npm version](https://img.shields.io/npm/v/supa-ui?style=flat-square&color=3ecf8e)](https://www.npmjs.com/package/supa-ui)
[![npm downloads](https://img.shields.io/npm/dm/supa-ui?style=flat-square&color=0ea5e9)](https://www.npmjs.com/package/supa-ui)
[![license](https://img.shields.io/npm/l/supa-ui?style=flat-square)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4_Scoped-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Playground](https://img.shields.io/badge/Demo-supa--ui--three.vercel.app-111827?style=flat-square)](https://supa-ui-three.vercel.app)

UI kit moderne et léger pour **React** et **Next.js**, avec système de thème complet (`SupaUIProvider`), tiroir/modale portail (`PortalModal`) et notifications intégrées (**Toastly**).

- **Zéro conflit CSS** : toutes les classes internes sont préfixées `sui:` et toutes les variables de thème utilisent `--sui-*`, strictement scopées à `[data-supa-ui]`.
- **100 % personnalisable** : presets de couleurs, modes clair/sombre/système, radius, densité, props par défaut globales et surcharge par slot (`classNames` / `styles`).
- **Prêt pour la production** : composants typés TypeScript, compatibles React 18/19, Next.js App Router (SSR-safe) et respectueux de `prefers-reduced-motion`.
- **Playground interactif** : [supa-ui-three.vercel.app](https://supa-ui-three.vercel.app)

---

## Installation

Installez le package avec votre gestionnaire préféré :

```bash
npm install supa-ui
# ou
pnpm add supa-ui
# ou
yarn add supa-ui
# ou
bun add supa-ui
```

### Importer les styles

**Projet sans Tailwind CSS** — dans `app/layout.tsx` (ou le point d'entrée de votre app) :

```tsx
import "supa-ui/styles.css";
```

**Projet avec Tailwind CSS v4** — dans `app/globals.css` :

```css
@import "tailwindcss";
@import "supa-ui/styles.css";
```

> `supa-ui/styles.css` inclut déjà le thème, les animations scopées et les utilitaires préfixés `sui:`. Il n'écrase pas vos styles globaux ni vos classes Tailwind.

---

## Utilisation

### Démarrage rapide

```tsx
import { Button, Card, CardHeader, CardTitle, CardContent } from "supa-ui";

export function Example() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Bienvenue sur Supa UI</CardTitle>
            </CardHeader>
            <CardContent>
                <Button variant="primary">Commencer</Button>
            </CardContent>
        </Card>
    );
}
```

### Personnalisation & thème (`SupaUIProvider`)

Enveloppez votre application pour configurer le mode (`light`, `dark`, `system`), les couleurs (ou un preset), le radius, la densité et les props par défaut de chaque composant :

```tsx
import { SupaUIProvider, SUPA_UI_PRESETS } from "supa-ui";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <SupaUIProvider
            theme={{
                mode: "system",
                colors: SUPA_UI_PRESETS.emerald.colors,
                radius: "md",
                density: "comfortable",
                defaults: {
                    button: { variant: "primary" },
                    card: { variant: "elevated" },
                    portalModal: { placement: "bottom" }
                }
            }}
        >
            {children}
        </SupaUIProvider>
    );
}
```

Chaque composant accepte aussi `classNames` et `styles` pour personnaliser ses slots internes (avec vos propres classes non préfixées).

Pour activer le mode sombre sans `SupaUIProvider`, ajoutez simplement la classe `dark` sur `<html>`.

### `PortalModal` (bottom-sheet & modale via portail)

```tsx
import { useState } from "react";
import { Button, PortalModal } from "supa-ui";

export function ReportDrawer() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>Créer un rapport</Button>
            <PortalModal
                open={open}
                onClose={() => setOpen(false)}
                placement="bottom" // "bottom" | "responsive" | "center"
                title="Créer un rapport"
                description="S'ouvre du bas vers le haut avec une transition fluide."
            >
                <p>Contenu du rapport...</p>
            </PortalModal>
        </>
    );
}
```

### Toastly (toasts, alertes & confirmations)

```tsx
import { ToastlyProvider, toastly } from "supa-ui";

export function App({ children }: { children: React.ReactNode }) {
    return (
        <ToastlyProvider position="bottom-right" duration={4000}>
            {children}
        </ToastlyProvider>
    );
}

// Déclenchement depuis n'importe quel composant
toastly.success("Profil enregistré");
toastly.promise(save(), {
    loading: "Envoi en cours...",
    success: "Enregistré !",
    error: "Échec de l'envoi"
});
await toastly.alert({ title: "Session", message: "Votre session expire bientôt." });
const confirmed = await toastly.confirm({ title: "Supprimer cet élément ?", danger: true });
```

### Composants disponibles

- **UI** : `Button`, `Badge`, `Avatar`, `Spinner`, `Icon`, `Card`, `Link`, `Input`, `OtpInput`, `Select`, `Textarea`, `Checkbox`, `Tabs`, `Dropdown`, `Modal`, `PortalModal`
- **Auth** : `AuthForm`, `LoginForm`, `SignupForm`, `ForgotPasswordForm`, `ResetPasswordForm`, `VerifyOtpForm`
- **Layout** : `Header`, `Navbar`, `Sidebar`, `Footer`, `Container`, `Layout`
- **Shared** : `PageHeader`, `EmptyState`, `LoadingState`
- **Thème & Notifications** : `SupaUIProvider`, `SUPA_UI_PRESETS`, `ToastlyProvider`, `toastly`

---

## Contribution

Les contributions sont les bienvenues ! Pour installer le projet en local, comprendre les conventions du dépôt et soumettre une Pull Request, consultez **[CONTRIBUTING.md](./CONTRIBUTING.md)**.

---

## Licence

Distribué sous licence [MIT](./LICENSE).
