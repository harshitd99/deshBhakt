import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

interface PageShellProps {
  children: React.ReactNode;
  showFooter?: boolean;
}

export function PageShell({
  children,
  showFooter = true,
}: PageShellProps) {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />

      <main>{children}</main>

      {showFooter && <Footer />}
    </div>
  );
}