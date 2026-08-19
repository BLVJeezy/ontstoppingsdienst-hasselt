import logo from "@/assets/riory-logo-footer.svg";

const Footer = () => {
  return (
    <footer className="bg-charcoal section-padding py-12 md:py-16">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <img src={logo} alt="RIORY" className="h-10 mb-4" />
            <p className="text-sm text-primary-foreground/50 font-body">
              Loodgieter &amp; ontstoppingsdienst<br />
              Actief in heel Hasselt, 24/7.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-primary-foreground mb-4 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70 font-body">
              <li>
                <a href="tel:+32472502814" className="hover:text-primary transition-colors">
                  0472 50 28 14
                </a>
              </li>
              <li>
                <a href="mailto:afspraak@riory.be" className="hover:text-primary transition-colors">
                  afspraak@riory.be
                </a>
              </li>
              <li className="pt-1">Bilzen-Hoeselt, Limburg</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-primary-foreground mb-4 text-sm uppercase tracking-wider">
              Riory
            </h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70 font-body">
              <li>
                <a href="https://riory.be" className="hover:text-primary transition-colors">
                  Hoofdsite riory.be
                </a>
              </li>
              <li>
                <a href="https://riory.be/afspraak" className="hover:text-primary transition-colors">
                  Afspraak maken
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-primary-foreground/40 font-body">
          <span>© {new Date().getFullYear()} Riory BV — Ontstoppingsdienst Hasselt. Onderdeel van riory.be.</span>
          <span>Bilzen-Hoeselt, Limburg, België</span>
        </div>

        <div className="mt-4 flex justify-center sm:justify-end">
          <a
            href="https://solynglobal.be/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-primary-foreground/15 text-primary-foreground/50 text-xs font-body hover:text-primary hover:border-primary/40 transition-colors"
          >
            Created by Solyn Global
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
