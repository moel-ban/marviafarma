import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { CategoryEditor } from "@/components/admin/category-editor";
type Params=Promise<{id:string}>;
export default async function EditCategoryPage({params}:{params:Params}){const {id}=await params;const category=await prisma.category.findUnique({where:{id}});if(!category)notFound();return <CategoryEditor category={category}/>;}
