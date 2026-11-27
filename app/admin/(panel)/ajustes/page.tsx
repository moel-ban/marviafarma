import { prisma } from "@/lib/prisma";
import { SettingsAdmin } from "@/components/admin/settings-admin";
type SearchParams=Promise<{tab?:string}>;
export default async function SettingsPage({searchParams}:{searchParams:SearchParams}){const {tab="general"}=await searchParams;const [settings,zones,payments,templates,discounts]=await Promise.all([prisma.siteSetting.findMany({orderBy:{key:"asc"}}),prisma.shippingZone.findMany({include:{methods:true}}),prisma.paymentMethod.findMany({orderBy:{position:"asc"}}),prisma.emailTemplate.findMany({orderBy:{key:"asc"}}),prisma.discount.findMany({orderBy:{createdAt:"desc"}})]);return <SettingsAdmin tab={tab} settings={settings} zones={zones} payments={payments} templates={templates} discounts={discounts}/>;}
