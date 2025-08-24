import { Header } from "./_components/header";
import { Footer } from "./_components/footer";
import { Cursor } from "./_components/cursor";

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Cursor />
      <Header />
      <main className="flex-grow container mx-auto px-4 md:px-8 py-16 md:py-24">
        {children}
      </main>
      <Footer />
    </div>
  );
}
