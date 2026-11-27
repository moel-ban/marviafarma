import { z } from "zod";

export const cartItemSchema = z.object({
  variantId: z.string().min(1),
  quantity: z.coerce.number().int().min(1).max(10).default(1),
});

export const updateCartItemSchema = z.object({
  itemId: z.string().min(1),
  quantity: z.coerce.number().int().min(1).max(10),
});

const phoneRegex = /^[+()\d\s.-]{7,20}$/;

export const checkoutSchema = z.object({
  firstName: z.string().trim().min(2, "Introduce tu nombre").max(80),
  lastName: z.string().trim().min(2, "Introduce tus apellidos").max(120),
  email: z.string().trim().email("Introduce un correo válido").max(160),
  phone: z.string().trim().regex(phoneRegex, "Introduce un teléfono válido").max(20),
  line1: z.string().trim().min(5, "Introduce tu dirección").max(160),
  line2: z.string().trim().max(160).optional().or(z.literal("")),
  postalCode: z
    .string()
    .trim()
    .regex(/^\d{4,5}$/, "El código postal debe tener 4 o 5 dígitos"),
  city: z.string().trim().min(2, "Introduce tu ciudad").max(120),
  province: z.string().trim().min(2, "Selecciona tu provincia").max(120),
  country: z.string().trim().length(2).default("ES"),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
  paymentMethodCode: z.string().trim().min(1, "Selecciona un método de pago"),
  acceptTerms: z.literal("on", { errorMap: () => ({ message: "Debes aceptar los términos" }) }),
  acceptPrivacy: z.literal("on", { errorMap: () => ({ message: "Debes aceptar la privacidad" }) }),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Introduce tu nombre").max(120),
  email: z.string().trim().email("Introduce un correo válido").max(160),
  topic: z.enum(["pedido", "producto", "privacidad", "otro"]).default("otro"),
  message: z.string().trim().min(10, "Cuéntanos tu consulta (mínimo 10 caracteres)").max(4000),
  orderNumber: z.string().trim().max(40).optional().or(z.literal("")),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Introduce un correo válido").max(160),
  source: z.string().trim().max(60).optional(),
});

export const productSchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9-]+$/, "El slug solo admite minúsculas, números y guiones"),
  categoryId: z.string().min(1),
  secondaryCategoryId: z.string().optional().or(z.literal("")),
  sku: z.string().trim().min(2).max(60),
  shortDescription: z.string().trim().max(600).optional().or(z.literal("")),
  description: z.string().trim().max(6000).optional().or(z.literal("")),
  longDescription: z.string().trim().max(40000).optional().or(z.literal("")),
  ingredients: z.string().trim().max(400).optional().or(z.literal("")),
  concentration: z.string().trim().max(120).optional().or(z.literal("")),
  format: z.string().trim().max(120).optional().or(z.literal("")),
  manufacturer: z.string().trim().max(160).optional().or(z.literal("")),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]).default("DRAFT"),
  visibility: z.enum(["PUBLIC", "HIDDEN", "SEARCH_ONLY"]).default("PUBLIC"),
  featured: z.string().optional(),
  saleEnabled: z.string().optional(),
  prescriptionRequired: z.string().optional(),
  badge: z.string().trim().max(60).optional().or(z.literal("")),
  seoTitle: z.string().trim().max(200).optional().or(z.literal("")),
  seoDescription: z.string().trim().max(400).optional().or(z.literal("")),
  imageUrl: z.string().trim().max(500).optional().or(z.literal("")),
  variants: z.string().min(2, "Añade al menos una presentación"),
  attributes: z.string().optional(),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/),
  description: z.string().trim().max(600).optional().or(z.literal("")),
  longDescription: z.string().trim().max(8000).optional().or(z.literal("")),
  position: z.coerce.number().int().min(0).max(999).default(0),
  isActive: z.string().optional(),
  showInNavigation: z.string().optional(),
  showInCatalog: z.string().optional(),
  image: z.string().trim().max(500).optional().or(z.literal("")),
  seoTitle: z.string().trim().max(200).optional().or(z.literal("")),
  seoDescription: z.string().trim().max(400).optional().or(z.literal("")),
});

export const blogSchema = z.object({
  title: z.string().trim().min(3).max(220),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(220)
    .regex(/^[a-z0-9-]+$/),
  excerpt: z.string().trim().max(600).optional().or(z.literal("")),
  content: z.string().trim().min(10),
  categoryId: z.string().optional().or(z.literal("")),
  author: z.string().trim().max(120).default("Equipo editorial Meravia Farma"),
  image: z.string().trim().max(500).optional().or(z.literal("")),
  readingTime: z.coerce.number().int().min(1).max(120).default(5),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  featured: z.string().optional(),
  seoTitle: z.string().trim().max(200).optional().or(z.literal("")),
  seoDescription: z.string().trim().max(400).optional().or(z.literal("")),
});

export const faqSchema = z.object({
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(5).max(3000),
  category: z.string().trim().max(60).default("general"),
  position: z.coerce.number().int().min(0).max(999).default(0),
  isActive: z.string().optional(),
});

export const userSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  password: z.string().min(8, "Mínimo 8 caracteres").max(100),
  roleId: z.string().min(1),
});

export function firstError(error: z.ZodError) {
  return error.issues[0]?.message ?? "Revisa los datos del formulario";
}

export function fieldErrors(error: z.ZodError) {
  const map: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!map[key]) map[key] = issue.message;
  }
  return map;
}
