import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export type AdminContext = {
  userId: string;
  adminId: string;
  name: string;
  email: string;
  role: string;
  permissions: Set<string>;
};

export async function requireAdmin(): Promise<AdminContext> {
  const session = await auth();
  if (!session?.user?.id) redirect("/admin/login?next=/admin");

  const admin = await prisma.adminUser.findUnique({
    where: { userId: session.user.id },
    include: {
      user: true,
      role: { include: { permissions: { include: { permission: true } } } },
    },
  });

  if (!admin || admin.status !== "ACTIVE") redirect("/admin/login");

  return {
    userId: admin.userId,
    adminId: admin.id,
    name: admin.user.name ?? admin.user.email,
    email: admin.user.email,
    role: admin.role.name,
    permissions: new Set(admin.role.permissions.map((item) => item.permission.key)),
  };
}

export async function getAdminSession() {
  const session = await auth();
  if (!session?.user?.id) return null;
  const admin = await prisma.adminUser.findUnique({
    where: { userId: session.user.id },
    include: { user: true, role: true },
  });
  if (!admin || admin.status !== "ACTIVE") return null;
  return { session, admin };
}

export function can(ctx: AdminContext, permission: string) {
  return ctx.permissions.has(permission) || ctx.role === "SUPER_ADMIN";
}

export async function logAudit(input: {
  actorId?: string;
  action: string;
  entity?: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  ip?: string;
  userAgent?: string;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        actorId: input.actorId,
        action: input.action,
        entity: input.entity,
        entityId: input.entityId,
        metadata: (input.metadata ?? undefined) as never,
        ip: input.ip,
        userAgent: input.userAgent,
      },
    });
  } catch {
    // Audit logging must never break the request.
  }
}
