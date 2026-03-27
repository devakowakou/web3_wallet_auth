# Web3 Wallet Auth

Application React pour la connexion et l’état d’un portefeuille Ethereum (ex. MetaMask) via `window.ethereum`, avec interface basée sur shadcn/ui et Tailwind CSS.

## Prérequis

- [Node.js](https://nodejs.org/) (version LTS recommandée)
- [pnpm](https://pnpm.io/) (gestionnaire de paquets utilisé par le projet)

## Stack technique

| Domaine | Technologie |
|--------|-------------|
| Build & dev | [Vite](https://vitejs.dev/) |
| Langage | [TypeScript](https://www.typescriptlang.org/) |
| UI | [React 18](https://react.dev/) |
| Composants | [shadcn/ui](https://ui.shadcn.com/) (Radix UI) |
| Styles | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) |
| Routage | [React Router](https://reactrouter.com/) (`HashRouter`) |
| Données async | [TanStack Query](https://tanstack.com/query) |
| HTTP | [Axios](https://axios-http.com/) |
| Backend optionnel | [Supabase](https://supabase.com/) (`@supabase/supabase-js`) |

## Démarrage rapide

```bash
pnpm install
pnpm dev
```

L’application est servie en développement par Vite (URL affichée dans le terminal).

### Scripts utiles

| Commande | Rôle |
|----------|------|
| `pnpm dev` | Serveur de développement (`VITE_ENABLE_ROUTE_MESSAGING=true`) |
| `pnpm build` | Build de production |
| `pnpm build:dev` | Build mode development + sourcemaps |
| `pnpm preview` | Prévisualisation du build |
| `pnpm lint` | ESLint sur le dépôt |
| `pnpm test:edge-functions` | Tests Deno des Edge Functions Supabase (`supabase/edge_function`) |

## Structure du projet

```
src/
├── api/           # Clients HTTP / types d’API (voir `demo.ts`)
├── components/    # Composants partagés (dont `ui/` shadcn)
├── hooks/         # Hooks React (`useWallet`, etc.)
├── lib/           # Constantes partagées (`ROUTE_PATHS`, utilitaires)
├── pages/         # Pages par route (souvent `.../Index.tsx`)
├── App.tsx        # Routes et fournisseurs globaux
└── main.tsx       # Point d’entrée
```

Les chemins d’import `@/` pointent vers `src/` (alias Vite).

## Conventions de développement

### Thème et styles

Adapter le thème dans `src/index.css` et la configuration Tailwind v4 intégrée au projet (plugin Vite), plutôt que d’introduire une config obsolète si le projet n’en expose pas.

### Pages et routage

1. Définir les pages nécessaires sous `src/pages/`, avec un point d’entrée `Index.tsx` par page (ou un fichier dédié comme `Home.tsx` si déjà en place).
2. Enregistrer les routes dans `src/App.tsx` et, si besoin, les constantes de chemins dans `src/lib/index.ts` (`ROUTE_PATHS`).
3. Pages simples : logique principale dans l’entrée de page.
4. Pages complexes : découper en sous-dossiers `components/`, `hooks/`, et éventuellement `stores/` avec [Zustand](https://github.com/pmndrs/zustand) pour l’état partagé lourd.

### Qualité avant livraison

```bash
pnpm install
pnpm lint
npx tsc --noEmit -p tsconfig.app.json --strict
```

Corriger les erreurs signalées avant de considérer la tâche terminée.

## API backend et Supabase

- **Nouvelles intégrations HTTP** : ajouter un module dans `src/api/`, exporter les fonctions et les **types** des payloads / réponses. Le fichier `src/api/demo.ts` sert d’exemple (Axios + types).
- **Supabase** : implémenter les appels en respectant les types déjà définis ; éviter de les modifier sans repasser sur tous les fichiers qui les importent.

## Wallet (MetaMask)

Le hook `useWallet` (`src/hooks/useWallet.ts`) s’appuie sur `window.ethereum` (EIP-1193). L’utilisateur doit disposer d’une extension compatible (ex. MetaMask) pour se connecter.

## Licence

Projet privé (`private: true` dans `package.json`).
