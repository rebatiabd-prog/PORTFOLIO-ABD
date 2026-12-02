import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=JetBrains+Mono:wght@400;500;600&family=Syne:wght@700;800&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#09090B" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let code = "Erreur";
  let title = "Une erreur inattendue est survenue.";
  let details = "Veuillez réessayer ou revenir à la page d'accueil.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    code = String(error.status);
    title = error.status === 404 ? "Page introuvable" : "Erreur serveur";
    details =
      error.status === 404
        ? "La page que vous cherchez n'existe pas ou a été déplacée."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-[#09090B] px-4 text-center text-neutral-100">
      <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
        {code}
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-neutral-50 sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
        {details}
      </p>
      <a href="/" className="btn-shimmer mt-8">
        Retour à l&apos;accueil
      </a>
      {stack && (
        <pre className="mt-8 w-full max-w-3xl overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-900 p-4 text-left font-mono text-xs text-neutral-400">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
