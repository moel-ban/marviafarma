import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/admin-shell";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const ctx = await requireAdmin();
  const pendingOrders = await prisma.order.count({
    where: { status: { in: ["NEW", "PENDING"] } },
  });

  return (
    <AdminShell
      name={ctx.name}
      email={ctx.email}
      role={ctx.role}
      permissions={[...ctx.permissions]}
      pendingOrders={pendingOrders}
    >
      {children}
    </AdminShell>
  );
}
