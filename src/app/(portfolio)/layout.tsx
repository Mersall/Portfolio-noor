import { Header } from "./_components/header";
import { Footer } from "./_components/footer";
import { getSettings } from "@/lib/store/settings.server";

export default async function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header siteTitle={settings?.siteTitle || 'Portfolio'} />
      <main className="flex-grow py-16 md:py-24">
        {children}
      </main>
      <Footer settings={settings} />
    </div>
  );
}
