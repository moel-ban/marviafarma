import { BlogEditor } from "@/components/admin/blog-editor";
import { prisma } from "@/lib/prisma";
export default async function NewBlogPage(){const categories=await prisma.blogCategory.findMany({orderBy:{position:"asc"}});return <BlogEditor categories={categories}/>;}
