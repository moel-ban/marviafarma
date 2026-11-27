import Link from "next/link";
import { ArrowRight, Euro, Package, ShoppingCart, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDateTime, formatEUR, orderStatusLabel, statusTone, toNumber } from "@/lib/money";

export default async function AdminDashboard() {
  const [orders, revenue, customers, products, recent] = await Promise.all([
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { total: true }, where: { status: { notIn: ["CANCELLED", "REFUNDED"] } } }),
    prisma.customer.count(),
    prisma.product.count({ where: { status: "ACTIVE" } }),
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 8, include: { items: true } }),
  ]);
  const pending = recent.filter((order) => ["NEW", "PENDING"].includes(order.status)).length;
  const cards = [
    ["Pedidos", String(orders), ShoppingCart, "/admin/pedidos"],
    ["Ingresos", formatEUR(toNumber(revenue._sum.total)), Euro, "/admin/pedidos"],
    ["Clientes", String(customers), Users, "/admin/clientes"],
    ["Productos activos", String(products), Package, "/admin/productos"],
  ] as const;
  return (
    <div className="space-y-8">
      <div>
        <p className="section-kicker">Resumen</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-950">Buenos días, equipo.</h1>
        <p className="mt-2 text-sm text-muted">Actividad reciente de la tienda y del catálogo.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value, Icon, href]) => (
          <Link key={label} href={href} className="rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-xl bg-green-50 text-green-700"><Icon className="size-5" /></span>
              <ArrowRight className="size-4 text-muted" />
            </div>
            <p className="mt-5 text-xs font-semibold text-muted">{label}</p>
            <p className="mt-1 text-2xl font-extrabold text-navy-950">{value}</p>
          </Link>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <section className="rounded-2xl border border-line bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div><h2 className="text-lg font-bold text-navy-950">Pedidos recientes</h2><p className="mt-1 text-xs text-muted">Últimas operaciones registradas.</p></div>
            <Link href="/admin/pedidos" className="text-xs font-bold text-green-700">Ver todos →</Link>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[38rem] text-left text-sm">
              <thead className="border-b border-line text-[0.65rem] uppercase tracking-wider text-muted"><tr><th className="pb-3">Pedido</th><th className="pb-3">Cliente</th><th className="pb-3">Estado</th><th className="pb-3 text-right">Total</th></tr></thead>
              <tbody className="divide-y divide-line">
                {recent.map((order) => <tr key={order.id}><td className="py-3"><Link className="font-bold text-navy-950 hover:text-green-700" href={`/admin/pedidos/${order.id}`}>{order.orderNumber}</Link><span className="mt-0.5 block text-[0.65rem] text-muted">{formatDateTime(order.createdAt)}</span></td><td className="py-3 text-muted">{order.firstName} {order.lastName}</td><td className="py-3"><span className={`rounded-full px-2 py-1 text-[0.65rem] font-bold ${statusTone[order.status]}`}>{orderStatusLabel[order.status]}</span></td><td className="py-3 text-right font-bold text-navy-950">{formatEUR(order.total)}</td></tr>)}
              </tbody>
            </table>
          </div>
        </section>
        <aside className="space-y-4">
          <div className="rounded-2xl bg-navy-950 p-6 text-white"><p className="text-xs font-bold uppercase tracking-widest text-green-500">Atención</p><p className="mt-3 text-3xl font-extrabold">{pending}</p><p className="mt-1 text-sm text-white/60">pedidos nuevos en esta vista</p><Link href="/admin/pedidos?estado=NEW" className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-green-500">Revisar pedidos <ArrowRight className="size-3.5" /></Link></div>
          <div className="rounded-2xl border border-line bg-white p-5 shadow-sm"><p className="text-sm font-bold text-navy-950">Accesos rápidos</p><div className="mt-3 grid gap-2">{[["Nuevo producto","/admin/productos/nuevo"],["Editar envíos","/admin/ajustes?tab=envios"],["Escribir artículo","/admin/blog/nuevo"]].map(([label,href])=><Link key={href} href={href} className="flex items-center justify-between rounded-xl bg-canvas px-3 py-3 text-xs font-bold text-navy-900">{label}<ArrowRight className="size-3.5 text-green-700"/></Link>)}</div></div>
        </aside>
      </div>
    </div>
  );
}
