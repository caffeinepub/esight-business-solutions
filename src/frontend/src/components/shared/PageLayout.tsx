import { Toaster } from "@/components/ui/sonner";
import { Footer } from "../layout/Footer";
import { Header } from "../layout/Header";
import { WhatsAppButton } from "../layout/WhatsAppButton";

interface PageLayoutProps {
  children: React.ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
      <Toaster position="bottom-left" />
    </div>
  );
}
