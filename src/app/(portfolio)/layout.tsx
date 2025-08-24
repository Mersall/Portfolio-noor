import { Header } from "./_components/header";
import { Footer } from "./_components/footer";

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 md:px-8 py-16">
        {children}
      </main>
      <Footer />
    </>
  );
}
