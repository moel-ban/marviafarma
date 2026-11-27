import { ProductEditor } from "@/components/admin/product-editor";
import { prisma } from "@/lib/prisma";
export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { position: "asc" } });
  return <ProductEditor categories={categories} />;
}
