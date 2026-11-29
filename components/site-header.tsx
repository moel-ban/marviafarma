"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Banknote,
  Menu,
  Search,
  ShoppingBag,
  Truck,
  X,
  ChevronRight,
} from "lucide-react";
import { Logo } from "@/components/logo";

type CategoryLink = { name: string; slug: string };

export function SiteHeader({
  categories,
  cartCount,
  announcement,
  announcementEnabled,
}: {
  categories: CategoryLink[];
  cartCount: number;
  announcement: string;
  announcementEnabled: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {announcementEnabled && announcement ? (
        <div className="bg-navy-950 text-white">
          <div className="container-shell flex min-h-9 items-center justify-center gap-4 py-2 text-center text-[0.7rem] font-semibold tracking-wide sm:text-xs">
            <span className="inline-flex items-center gap-1.5">
              <Banknote className="size-3.5 text-green-500" aria-hidden />
              Pago contra reembolso
            </span>
            <span className="text-white/30" aria-hidden>
              •
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="size-3.5 text-green-500" aria-hidden />
              Entrega en 24 h
            </span>
            <span className="hidden text-white/30 sm:inline" aria-hidden>
              •
            </span>
            <span className="hidden sm:inline">Sin tarjeta bancaria</span>
          </div>
        </div>
      ) : null}

      <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 backdrop-blur-xl">
        <div className="container-shell flex h-18 items-center gap-4 lg:h-20">
          <Logo />
          <nav aria-label="Navegación principal" className="hidden items-center gap-0.5 xl:flex">
            <Link
              href="/ayuda"
              className="rounded-full px-3 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
            >
              Ayuda
            </Link>
            <Link
              href="/consejos"
              className="rounded-full px-3 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
            >
              Consejos
            </Link>
            <Link
              href="/quienes-somos"
              className="rounded-full px-3 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
            >
              Quiénes somos
            </Link>
          </nav>

          <form action="/search" className="relative ml-auto hidden w-full max-w-72 lg:block">
            <label htmlFor="global-search" className="visually-hidden">
              Buscar productos
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden
            />
            <input
              id="global-search"
              name="q"
              type="search"
              placeholder="Busca productos de parafarmacia..."
              className="h-11 w-full rounded-full border border-line bg-canvas pl-10 pr-4 text-sm outline-none transition focus:border-green-500 focus:bg-white"
            />
          </form>

          <div className="hidden items-center gap-1 sm:flex">
            <Link
              href="/carrito"
              aria-label={`Cesta de la compra, ${cartCount} ${cartCount === 1 ? "producto" : "productos"}`}
              className="relative grid size-11 place-items-center rounded-full bg-navy-900 text-white transition hover:bg-navy-800"
            >
              <ShoppingBag className="size-5" aria-hidden />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-green-500 px-1 text-[0.65rem] font-bold text-navy-950">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              ) : null}
            </Link>
          </div>

          <Link
            href="/carrito"
            aria-label={`Cesta con ${cartCount} productos`}
            className="relative ml-auto grid size-11 place-items-center rounded-full bg-navy-900 text-white sm:hidden"
          >
            <ShoppingBag className="size-5" aria-hidden />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-green-500 px-1 text-[0.65rem] font-bold text-navy-950">
                {cartCount}
              </span>
            ) : null}
          </Link>

          <button
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 place-items-center rounded-full border border-line text-navy-900 xl:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>

        <form action="/search" className="container-shell relative mb-3 lg:hidden">
          <label htmlFor="mobile-search" className="visually-hidden">
            Buscar productos
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            id="mobile-search"
            name="q"
            type="search"
            placeholder="Busca productos de parafarmacia..."
            className="h-11 w-full rounded-full border border-line bg-canvas pl-10 pr-4 text-sm outline-none focus:border-green-500"
          />
        </form>
      </header>

      <nav aria-label="Categorías de productos" className="bg-green-700 text-white">
        <div className="container-shell flex items-center overflow-x-auto scrollbar-none">
          <Link
            href="/"
            className={`shrink-0 whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors hover:bg-white/10 ${
              pathname === "/" ? "bg-white/15 underline decoration-white/60 underline-offset-4" : ""
            }`}
          >
            Inicio
          </Link>
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/parafarmacia/${category.slug}`}
              className={`shrink-0 whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors hover:bg-white/10 ${
                isActive(`/parafarmacia/${category.slug}`)
                  ? "bg-white/15 underline decoration-white/60 underline-offset-4"
                  : ""
              }`}
            >
              {category.name}
            </Link>
          ))}
          <Link
            href="/consejos"
            className={`shrink-0 whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors hover:bg-white/10 ${
              isActive("/consejos") ? "bg-white/15 underline decoration-white/60 underline-offset-4" : ""
            }`}
          >
            Consejos
          </Link>
          <Link
            href="/parafarmacia"
            className="ml-auto hidden shrink-0 whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors hover:bg-white/10 sm:block"
          >
            Ver todo el catálogo
          </Link>
        </div>
      </nav>

      {open ? (
        <div className="fixed inset-0 z-[60] xl:hidden" role="dialog" aria-modal="true" aria-label="Menú">
          <button
            type="button"
            aria-label="Cerrar menú"
            className="absolute inset-0 bg-navy-950/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[min(100%-2rem,22rem)] flex-col overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú"
                className="grid size-10 place-items-center rounded-full border border-line text-navy-900"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <nav aria-label="Navegación móvil" className="mt-8 flex flex-col">
              <Link href="/parafarmacia" className="flex items-center justify-between border-b border-line py-3.5 text-sm font-bold text-navy-950">
                Todos los productos
                <ChevronRight className="size-4 text-muted" aria-hidden />
              </Link>
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/parafarmacia/${category.slug}`}
                  className="flex items-center justify-between border-b border-line py-3.5 text-sm font-bold text-navy-950"
                >
                  {category.name}
                  <ChevronRight className="size-4 text-muted" aria-hidden />
                </Link>
              ))}
              {[
                ["Consejos", "/consejos"],
                ["Centro de ayuda", "/ayuda"],
                ["Quiénes somos", "/quienes-somos"],
                ["Contacto", "/contacto"],
                ["Mi cesta", "/carrito"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center justify-between border-b border-line py-3.5 text-sm font-bold text-navy-950"
                >
                  {label}
                  <ChevronRight className="size-4 text-muted" aria-hidden />
                </Link>
              ))}
            </nav>
            <div className="mt-8 rounded-2xl bg-green-50 p-4 text-xs leading-5 text-green-700">
              <p className="font-bold">Atención al cliente</p>
              <p className="mt-1">infosaludonnet@saludonnet24.es · Respondemos en 24-48 h laborables.</p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
