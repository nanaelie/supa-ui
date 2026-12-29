"use client";

import { useEffect, useState } from "react";
import {
    Badge,
    Button,
    EmptyState,
    Header,
    Icon,
    icons,
    Input,
    PageHeader,
    SupaUIProvider,
    ToastlyProvider,
    toastly,
    type IconName
} from "supa-ui";

const VERSION = "v0.5.0";
const ALL_ICON_NAMES = Object.keys(icons) as IconName[];
const SIZE_OPTIONS = [16, 20, 24, 32] as const;
const STROKE_OPTIONS = [1.25, 1.5, 2, 2.5] as const;

export default function IconsPage() {
    const [dark, setDark] = useState(false);
    const [query, setQuery] = useState("");
    const [size, setSize] = useState<(typeof SIZE_OPTIONS)[number]>(24);
    const [strokeWidth, setStrokeWidth] = useState<(typeof STROKE_OPTIONS)[number]>(1.5);
    const [copied, setCopied] = useState<IconName | null>(null);

    useEffect(() => {
        const frame = window.requestAnimationFrame(() => {
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            setDark(document.documentElement.classList.contains("dark") || prefersDark);
        });
        return () => window.cancelAnimationFrame(frame);
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", dark);
    }, [dark]);

    const normalized = query.trim().toLowerCase();
    const filtered = normalized
        ? ALL_ICON_NAMES.filter((name) => name.toLowerCase().includes(normalized))
        : ALL_ICON_NAMES;

    const copyIcon = async (name: IconName) => {
        const snippet = `<Icon name="${name}" size={${size}} strokeWidth={${strokeWidth}} />`;
        try {
            await navigator.clipboard.writeText(snippet);
            setCopied(name);
            toastly.success(`${snippet} copié.`);
            window.setTimeout(() => {
                setCopied((current) => (current === name ? null : current));
            }, 1500);
        } catch {
            toastly.error("Impossible de copier l'icône.");
        }
    };

    return (
        <SupaUIProvider theme={{ mode: dark ? "dark" : "light" }}>
            <ToastlyProvider position="bottom-right" maxVisible={3}>
                <div className="flex min-h-dvh flex-col bg-background text-foreground">
                    <Header
                        logo={
                            <div className="flex items-center gap-2">
                                <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                                    S
                                </span>
                                <span className="text-sm font-semibold">Supa UI</span>
                            </div>
                        }
                        segments={[
                            { label: "Playground", href: "/" },
                            { label: "Layouts", href: "/layouts" },
                            { label: "Icons", active: true, badge: String(ALL_ICON_NAMES.length) },
                            { label: "Auth", href: "/auth" }
                        ]}
                        actions={<Badge variant="primary">{VERSION}</Badge>}
                        utilities={
                            <Button
                                size="sm"
                                variant="outline"
                                leftIcon={<Icon name={dark ? "sun" : "moon"} size={16} />}
                                onClick={() => setDark((value) => !value)}
                                aria-pressed={dark}
                            >
                                <span className="hidden sm:inline">{dark ? "Mode clair" : "Mode sombre"}</span>
                            </Button>
                        }
                    />

                    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 p-4 sm:p-6">
                        <PageHeader
                            title="Icons"
                            description={`${filtered.length} / ${ALL_ICON_NAMES.length} icônes intégrées. Cliquez sur une icône pour copier son JSX.`}
                        />

                        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 lg:flex-row lg:items-center lg:justify-between">
                            <div className="w-full lg:max-w-sm">
                                <Input
                                    placeholder="Rechercher une icône..."
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    icon={<Icon name="search" size={16} />}
                                />
                            </div>

                            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                                <div className="flex items-center gap-1" role="group" aria-label="Taille">
                                    <span className="mr-1 text-foreground-muted">Size</span>
                                    {SIZE_OPTIONS.map((option) => (
                                        <Button
                                            key={option}
                                            size="tiny"
                                            variant={size === option ? "primary" : "ghost"}
                                            aria-pressed={size === option}
                                            onClick={() => setSize(option)}
                                        >
                                            {option}px
                                        </Button>
                                    ))}
                                </div>

                                <div className="flex items-center gap-1" role="group" aria-label="Épaisseur du trait">
                                    <span className="mr-1 text-foreground-muted">Stroke</span>
                                    {STROKE_OPTIONS.map((option) => (
                                        <Button
                                            key={option}
                                            size="tiny"
                                            variant={strokeWidth === option ? "primary" : "ghost"}
                                            aria-pressed={strokeWidth === option}
                                            onClick={() => setStrokeWidth(option)}
                                        >
                                            {option}
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {filtered.length === 0 ? (
                            <EmptyState
                                variant="bordered"
                                icon={<Icon name="search" size={24} />}
                                title="Aucune icône trouvée"
                                description={`Aucun résultat pour « ${query} ».`}
                                action={
                                    <Button size="sm" variant="outline" onClick={() => setQuery("")}>
                                        Réinitialiser la recherche
                                    </Button>
                                }
                            />
                        ) : (
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                                {filtered.map((name) => {
                                    const isCopied = copied === name;
                                    return (
                                        <button
                                            key={name}
                                            type="button"
                                            onClick={() => copyIcon(name)}
                                            title={`Copier <Icon name="${name}" />`}
                                            className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border p-4 transition-colors ${
                                                isCopied
                                                    ? "border-primary bg-accent text-foreground"
                                                    : "border-border bg-card text-foreground-muted hover:border-border-strong hover:bg-accent hover:text-foreground"
                                            }`}
                                        >
                                            <Icon name={isCopied ? "check" : name} size={size} strokeWidth={strokeWidth} />
                                            <span className="max-w-full truncate text-[11px] font-medium">
                                                {isCopied ? "Copié !" : name}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </main>
                </div>
            </ToastlyProvider>
        </SupaUIProvider>
    );
}
