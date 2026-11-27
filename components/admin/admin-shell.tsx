"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BarChart3,
  BookOpen,
  ChevronRight,
  CreditCard,
  ExternalLink,
  FileText,
  FolderTree,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Package,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Users,
  X,
} from "lucide-react";
import { logoutAction } from "@/actions/auth";
import { Logo } from "@/components/logo";

export type AdminNavItem = {
  label: string;
  href: string;
  icon: keyof typeof icons;
  permission?: string;
};

const icons = {
  dashboard: LayoutDashboard,
  orders: ShoppingCart,
  products: Package,
  categories: FolderTree,
  customers: Users,
  blog: BookOpen,
  media: ImageIcon,
  contacts: Mail,
  subscribers: FileText,
  settings: Settings,
  shipping: Truck,
  payments: CreditCard,
  seo: BarChart3,
  email: Mail,
  users: ShieldCheck,
  audit: FileText,
};

const primary: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "dashboard", permission: "dashboard.view" },
  { label: "Pedidos", href: "/admin/pedidos", icon: "orders", permission: "orders.read" },
  { label: "Productos", href: "/admin/productos", icon: "products", permission: "products.read" },
  { label: "Categorías", href: "/admin/categorias", icon: "categories", permission: "categories.write" },
  { label: "Clientes", href: "/admin/clientes", icon: "customers", permission: "customers.read" },
  { label: "Blog", href: "/admin/blog", icon: "blog", permission: "blog.write" },
  { label: "Medios", href: "/admin/medios", icon: "media", permission: "media.write" },
  { label: "Mensajes", href: "/admin/mensajes", icon: "contacts", permission: "contacts.read" },
  { label: "Suscriptores", href: "/admin/suscriptores", icon: "subscribers", permission: "customers.read" },
];

const configuration: AdminNavItem[] = [
  { label: "Tienda", href: "/admin/ajustes?tab=general", icon: "settings", permission: "settings.write" },
  { label: "Envíos", href: "/admin/ajustes?tab=envios", icon: "shipping", permission: "shipping.write" },
  { label: "Pagos", href: "/admin/ajustes?tab=pagos", icon: "payments", permission: "payments.write" },
  { label: "SEO", href: "/admin/ajustes?tab=seo", icon: "seo", permission: "settings.write" },
  { label: "Email", href: "/admin/ajustes?tab=email", icon: "email", permission: "emails.write" },
];

const security: AdminNavItem[] = [
  { label: "Usuarios y roles", href: "/admin/usuarios", icon: "users", permission: "users.write" },
  { label: "Auditoría", href: "/admin/auditoria", icon: "audit", permission: "audit.read" },
];

export function AdminShell({
  children,
  name,
  email,
  role,
  permissions,
  pendingOrders,
}: {
  children: React.ReactNode;
  name: string;
  email: string;
  role: string;
  permissions: string[];
  pendingOrders: number;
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

  const allowed = (item: AdminNavItem) =>
    !item.permission || permissions.includes(item.permission) || role === "SUPER_ADMIN";

  const isActive = (href: string) => {
    const base = href.split("?")[0];
    if (base === "/admin") return pathname === "/admin";
    return pathname.startsWith(base);
  };

  const renderItem = (item: AdminNavItem) => {
    if (!allowed(item)) return null;
    const Icon = icons[item.icon];
    const active = isActive(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
          active
            ? "bg-white/10 text-white"
            : "text-white/60 hover:bg-white/5 hover:text-white"
        }`}
        aria-current={active ? "page" : undefined}
      >
        <Icon className={`size-4 ${active ? "text-green-500" : "text-white/40 group-hover:text-white/70"}`} aria-hidden />
        <span className="flex-1">{item.label}</span>
        {item.href === "/admin/pedidos" && pendingOrders > 0 ? (
          <span className="grid min-w-5 place-items-center rounded-full bg-green-500 px-1.5 text-[0.65rem] font-bold text-navy-950">
            {pendingOrders}
          </span>
        ) : null}
        {active ? <ChevronRight className="size-3.5 text-white/30" aria-hidden /> : null}
      </Link>
    );
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 py-5">
        <Link href="/admin" className="[&_span]:!text-white">
          <Logo />
        </Link>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Cerrar menú"
          className="grid size-9 place-items-center rounded-full text-white/60 hover:bg-white/10 lg:hidden"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>

      <nav aria-label="Menú de administración" className="flex-1 space-y-5 overflow-y-auto px-3 pb-6">
        <div>
          <p className="px-3 pb-2 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white/30">
            Gestión
          </p>
          <div className="space-y-0.5">{primary.map(renderItem)}</div>
        </div>
        <div>
          <p className="px-3 pb-2 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white/30">
            Configuración
          </p>
          <div className="space-y-0.5">{configuration.map(renderItem)}</div>
        </div>
        <div>
          <p className="px-3 pb-2 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white/30">
            Seguridad
          </p>
          <div className="space-y-0.5">{security.map(renderItem)}</div>
        </div>
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-green-500 text-xs font-black text-navy-950">
            {name.slice(0, 1).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-white">{name}</p>
            <p className="truncate text-[0.65rem] text-white/40">{email}</p>
          </div>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-wide text-white/60">
            {role.replace("_", " ")}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 px-2 py-2 text-[0.65rem] font-bold text-white/70 hover:bg-white/5"
          >
            <ExternalLink className="size-3" aria-hidden />
            Ver tienda
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/15 px-2 py-2 text-[0.65rem] font-bold text-white/70 hover:bg-white/5"
            >
              <LogOut className="size-3" aria-hidden />
              Salir
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="sticky top-0 hidden h-screen bg-navy-950 lg:block">{sidebar}</aside>

      {open ? (
        <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true" aria-label="Menú">
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 left-0 w-[min(100%-3rem,18rem)] bg-navy-950 shadow-2xl">
            {sidebar}
          </div>
        </div>
      ) : null}

      <div className="min-w-0">
        <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menú"
              className="grid size-10 place-items-center rounded-xl border border-line text-navy-900 lg:hidden"
            >
              <Menu className="size-5" aria-hidden />
            </button>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-muted">Panel de administración</p>
              <p className="truncate text-sm font-bold text-navy-950">Meravia Farma</p>
            </div>
            {pendingOrders > 0 ? (
              <Link
                href="/admin/pedidos?estado=NEW"
                className="hidden items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-[0.7rem] font-bold text-amber-700 sm:inline-flex"
              >
                <ShoppingCart className="size-3.5" aria-hidden />
                {pendingOrders} pedido{pendingOrders === 1 ? "" : "s"} nuevo{pendingOrders === 1 ? "" : "s"}
              </Link>
            ) : null}
            <span className="hidden rounded-full bg-green-50 px-3 py-1.5 text-[0.7rem] font-bold text-green-700 sm:inline-flex">
              {role.replace("_", " ")}
            </span>
          </div>
        </header>
        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
