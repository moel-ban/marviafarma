import { prisma } from "@/lib/prisma";
import { getCartSummary } from "@/lib/cart";
import { getSettings, setting, settingBool } from "@/lib/settings";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CookieBanner } from "@/components/cookie-banner";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, cart, categories] = await Promise.all([
    getSettings(),
    getCartSummary(),
    prisma.category.findMany({
      where: { isActive: true, showInNavigation: true },
      orderBy: { position: "asc" },
      select: { name: true, slug: true },
    }),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-navy-950"
      >
        Saltar al contenido
      </a>
      <SiteHeader
        categories={categories}
        cartCount={cart.count}
        announcement={setting(settings, "site.announcement")}
        announcementEnabled={settingBool(settings, "site.announcementEnabled")}
      />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <SiteFooter
        categories={categories}
        email={setting(settings, "site.email")}
        description={setting(settings, "site.description")}
        legal={setting(settings, "footer.legal")}
      />
      <CookieBanner />
    </div>
  );
}
