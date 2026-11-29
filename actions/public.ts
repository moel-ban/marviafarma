"use server";

import { prisma } from "@/lib/prisma";
import { contactSchema, firstError, newsletterSchema } from "@/lib/validation";
import { queueTemplateEmail } from "@/lib/email";

export type FormState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
};

export async function subscribeNewsletter(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = newsletterSchema.safeParse({
    email: formData.get("email"),
    source: formData.get("source") ?? "homepage",
  });

  if (!parsed.success) {
    return { ok: false, message: firstError(parsed.error) };
  }

  const email = parsed.data.email.toLowerCase();
  const existing = await prisma.subscriber.findUnique({ where: { email } });

  if (existing) {
    if (existing.status === "UNSUBSCRIBED") {
      await prisma.subscriber.update({
        where: { id: existing.id },
        data: { status: "SUBSCRIBED" },
      });
      return { ok: true, message: "Te hemos vuelto a suscribir. Gracias." };
    }
    return { ok: true, message: "Ya estabas suscrito a nuestras novedades." };
  }

  await prisma.subscriber.create({
    data: { email, source: parsed.data.source || "homepage", status: "SUBSCRIBED" },
  });
  await queueTemplateEmail({
    to: email,
    templateKey: "newsletter-welcome",
    vars: { email },
    fallbackSubject: "Bienvenido/a a Saludonnet",
    fallbackHtml: "<h1>Gracias por suscribirte</h1>",
  });

  return { ok: true, message: "Suscripción confirmada. Gracias por seguirnos." };
}

export async function sendContactMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    topic: formData.get("topic") ?? "otro",
    message: formData.get("message"),
    orderNumber: formData.get("orderNumber") ?? "",
  });

  if (!parsed.success) {
    return { ok: false, message: firstError(parsed.error) };
  }

  const { name, email, topic, message, orderNumber } = parsed.data;
  const fullMessage = orderNumber
    ? `${message}\n\nNúmero de pedido: ${orderNumber}`
    : message;

  await prisma.contactMessage.create({
    data: { name, email, topic, message: fullMessage, status: "NEW" },
  });

  await queueTemplateEmail({
    to: email,
    templateKey: "contact-message",
    vars: { name },
    fallbackSubject: "Hemos recibido tu mensaje · Saludonnet",
    fallbackHtml: `<h1>Gracias por escribirnos, {{name}}</h1><p>Responderemos en 24-48 h laborables.</p>`,
  });

  await queueTemplateEmail({
    to: process.env.SEED_ADMIN_EMAIL || "infosaludonnet@saludonnet24.es",
    templateKey: "contact-message",
    vars: { name },
    fallbackSubject: `Nuevo mensaje de ${name} · Saludonnet`,
    fallbackHtml: `<p>${fullMessage}</p>`,
  });

  return {
    ok: true,
    message: "Mensaje enviado. Te responderemos en 24-48 h laborables.",
  };
}
