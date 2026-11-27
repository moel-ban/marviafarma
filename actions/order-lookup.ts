"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { FormState } from "@/actions/public";

export async function lookupOrder(_prev: FormState, formData: FormData): Promise<FormState> {
  const orderNumber = String(formData.get("orderNumber") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!orderNumber || !email) {
    return { ok: false, message: "Introduce el número de pedido y tu correo electrónico." };
  }

  const order = await prisma.order.findFirst({
    where: { orderNumber, email },
    select: { token: true },
  });

  if (!order) {
    return {
      ok: false,
      message:
        "No encontramos un pedido con esos datos. Revisa el número de pedido y el correo utilizado al comprar.",
    };
  }

  redirect(`/pedido/${order.token}`);
}
