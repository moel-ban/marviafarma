import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { BlogEditor } from "@/components/admin/blog-editor";
type Params=Promise<{id:string}>;
export default async function EditBlogPage({params}:{params:Params}){const {id}=await params;const [post,categories]=await Promise.all([prisma.blogPost.findUnique({where:{id}}),prisma.blogCategory.findMany({orderBy:{position:"asc"}})]);if(!post)notFound();return <BlogEditor categories={categories} post={post}/>;}
