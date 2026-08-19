import { Phone, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoBlack from "@/assets/riory-logo-black.svg";

const Navbar = () => {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="section-container flex items-center justify-between h-16 md:h-20 px-4 md:px-8">
        <a href="https://riory.be" className="flex items-center gap-2 shrink-0">
          <img src={logoBlack} alt="Riory" className="h-7 md:h-9" />
        </a>

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href="tel:+32472502814"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 md:px-5 md:py-2.5 rounded-full bg-[hsl(var(--urgent))] text-[hsl(var(--urgent-foreground))] font-heading font-bold text-[11px] md:text-sm uppercase tracking-wider shadow-[0_0_20px_hsl(var(--urgent)/0.5)] hover:shadow-[0_0_28px_hsl(var(--urgent)/0.7)] transition-shadow"
          >
            <AlertTriangle className="w-3.5 h-3.5 md:w-4 md:h-4" />
            0472 50 28 14
          </a>
          <a href="tel:+32472502814" className="sm:hidden">
            <Button size="icon" variant="outline" className="rounded-full">
              <Phone className="w-4 h-4" />
            </Button>
          </a>
          <Button variant="cta" className="rounded-full text-xs md:text-base px-4 md:px-6 h-9 md:h-11" asChild>
            <a href="https://riory.be/afspraak">Afspraak</a>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
