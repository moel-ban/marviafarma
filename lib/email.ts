import { prisma } from "@/lib/prisma";

export async function queueTemplateEmail(input: {
  to: string;
  templateKey: string;
  vars: Record<string, string>;
  fallbackSubject?: string;
  fallbackHtml?: string;
}) {
  try {
    const template = await prisma.emailTemplate.findUnique({ where: { key: input.templateKey } });
    const replace = (value: string) =>
      value.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, key: string) => input.vars[key] ?? "");
    const subject = replace(template?.subject ?? input.fallbackSubject ?? "Meravia Farma");
    const html = replace(template?.html ?? input.fallbackHtml ?? "<p>{{message}}</p>");
    await prisma.emailOutbox.create({
      data: {
        to: input.to,
        templateKey: input.templateKey,
        subject,
        html,
        status: "QUEUED",
        provider: process.env.RESEND_API_KEY ? "resend" : "outbox",
      },
    });
  } catch (error) {
    console.error("[email] unable to queue", error);
  }
}

export async function queueRawEmail(input: {
  to: string;
  subject: string;
  html: string;
  templateKey?: string;
}) {
  try {
    await prisma.emailOutbox.create({
      data: {
        to: input.to,
        subject: input.subject,
        html: input.html,
        templateKey: input.templateKey,
        status: "QUEUED",
        provider: process.env.RESEND_API_KEY ? "resend" : "outbox",
      },
    });
  } catch (error) {
    console.error("[email] unable to queue", error);
  }
}
