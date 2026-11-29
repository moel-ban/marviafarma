import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";

function smtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD);
}

async function deliverOutboxEmail(id: string, input: { to: string; subject: string; html: string }) {
  if (!smtpConfigured()) return;

  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE !== "false" : port === 465;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || `Saludonnet <${process.env.SMTP_USER}>`,
      to: input.to,
      subject: input.subject,
      html: input.html,
    });
    await prisma.emailOutbox.update({
      where: { id },
      data: { status: "SENT", provider: "smtp", sentAt: new Date(), error: null },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "SMTP delivery failed";
    await prisma.emailOutbox.update({
      where: { id },
      data: { status: "FAILED", provider: "smtp", error: message },
    });
    console.error("[email] SMTP delivery failed", error);
  }
}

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
    const subject = replace(template?.subject ?? input.fallbackSubject ?? "Saludonnet");
    const html = replace(template?.html ?? input.fallbackHtml ?? "<p>{{message}}</p>");
    const outbox = await prisma.emailOutbox.create({
      data: {
        to: input.to,
        templateKey: input.templateKey,
        subject,
        html,
        status: "QUEUED",
        provider: process.env.RESEND_API_KEY ? "resend" : "outbox",
      },
    });
    await deliverOutboxEmail(outbox.id, { to: outbox.to, subject: outbox.subject, html: outbox.html });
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
    const outbox = await prisma.emailOutbox.create({
      data: {
        to: input.to,
        subject: input.subject,
        html: input.html,
        templateKey: input.templateKey,
        status: "QUEUED",
        provider: process.env.RESEND_API_KEY ? "resend" : "outbox",
      },
    });
    await deliverOutboxEmail(outbox.id, { to: outbox.to, subject: outbox.subject, html: outbox.html });
  } catch (error) {
    console.error("[email] unable to queue", error);
  }
}
