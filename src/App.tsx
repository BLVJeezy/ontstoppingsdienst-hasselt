import {
  ArrowRight,
  Phone,
  AlertTriangle,
  Clock,
  Star,
  ShieldCheck,
  MapPin,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewsSection from "@/components/ReviewsSection";
import MapSection from "@/components/MapSection";
import StickyCallBar from "@/components/StickyCallBar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import rioryVan from "@/assets/riory-van.webp";
import heroDesktop from "@/assets/hero-desktop.webp";
import fotoOntstopping from "@/assets/refs/ontstopping-afvoerput-1.webp";
import fotoCamera from "@/assets/service-camera-inspectie.webp";
import fotoSeptisch from "@/assets/refs/septisch-1.webp";
import fotoRegenput from "@/assets/refs/regenput-1.webp";

// ---------------------------------------------------------------------------
// Content — overgenomen uit de bestaande riory.be regio-data voor Hasselt
// (src/data/locations.ts, slug "hasselt") zodat dit exact aansluit bij wat
// Google al kent van riory.be/regio/hasselt.
// ---------------------------------------------------------------------------
const hasselt = {
  city: "Hasselt",
  postalCode: "3500",
  h1: "Ontstoppingsdienst Hasselt ➤ 24/7 Riool Verstopt? Wij Zijn er",
  introLead: "Riool verstopt in Hasselt? Snel en vakkundig opgelost door Riory.",
  intro:
    "Loodgieter nodig in Hasselt? Of uw riool is verstopt, uw septische put loopt over, of u rioollucht heeft in huis — Riory is uw lokale loodgieter en ontstoppingsdienst in Hasselt, 24/7 bereikbaar, doorgaans binnen 1 à 2 uur ter plaatse. Wij werken dagelijks in heel Hasselt en alle deelgemeenten: Kermt, Kuringen, Stevoort, Wimmertingen en Sint-Lambrechts-Herk.",
  introExtra:
    "Of het nu gaat om een verstopte WC in een appartement in het centrum, een trage gootsteen in een rijhuis in Kermt, rioollucht in een kelder in Kuringen, of het ledigen van een septische put in het buitengebied rond Stevoort — wij kennen elk type woning en elk type rioolprobleem in Hasselt. Met professionele hogedrukapparatuur, camera-inspectie en zuigwagens lossen wij élk probleem op. Vaste prijzen, geen voorrijkosten in Hasselt, altijd netjes achtergelaten.",
  whyChooseUs: [
    "24/7 bereikbaar in Hasselt — ook weekend en feestdagen",
    "Doorgaans binnen 1 à 2 uur ter plaatse in Hasselt",
    "Geen rijkosten binnen Hasselt (postcode 3500)",
    "Vaste, transparante prijzen — geen verrassingen op de factuur",
    "Professionele hogedrukapparatuur, camera-inspectie en zuigwagens",
    "Zonder breekwerk waar mogelijk, altijd netjes achtergelaten",
    "Verzekerd, gecertificeerd en met garantie op de werken",
  ],
  services: [
    {
      title: "Ontstoppingsdienst Hasselt — WC, riool & afvoer",
      description: "Verstopte WC, gootsteen of douche in Hasselt? Onze ontstoppingsdienst Hasselt is 24/7 bereikbaar. Wij zijn snel ter plaatse in Hasselt-centrum, Kermt, Kuringen en alle deelgemeenten. Professionele hogedrukreiniging, vaste prijzen, geen verrassingen.",
      image: fotoOntstopping,
    },
    {
      title: "Camera-inspectie riool Hasselt",
      description: "Met een professionele camera-inspectie brengen wij de toestand van uw riool in Hasselt nauwkeurig in kaart. Ideaal bij terugkerende verstoppingen, rioollucht in huis of bij de aankoop van een woning in Hasselt. U ontvangt een rapport met beelden en advies.",
      image: fotoCamera,
    },
    {
      title: "Septische put ledigen Hasselt & ruimdienst",
      description: "Septische put of beerput vol in Hasselt? Riory ledigt, reinigt en controleert uw put met gespecialiseerde zuigwagens. Snel ter plaatse in heel Hasselt en omgeving — ook dringend. Regelmatig onderhoud voorkomt stankoverlast en dure herstellingen.",
      image: fotoSeptisch,
    },
    {
      title: "Kelder leegpompen en regenput reinigen Hasselt",
      description: "Kelder onder water of regenput die overloopt in Hasselt? Wij pompen snel leeg na hevige regenval, sporen de oorzaak op en bieden preventief onderhoud. Bereikbaar in heel Hasselt inclusief Kermt, Kuringen en Sint-Lambrechts-Herk.",
      image: fotoRegenput,
    },
  ],
  faq: [
    {
      question: "Is Riory ook een loodgieter in Hasselt?",
      answer: "Ja. Riory is zowel loodgieter als ontstoppingsdienst in Hasselt. Naast rioolentstoppingen en septische put ledigen voeren wij ook loodgieterwerk uit: afvoerleidingen herstellen, camera-inspecties en preventief onderhoud. Bel +32 472 50 28 14 voor een snelle afspraak in Hasselt.",
    },
    {
      question: "Hoe snel kan de ontstoppingsdienst ter plaatse zijn in Hasselt?",
      answer: "Bij spoedgevallen zoals een verstopte WC of wateroverlast streven wij ernaar om binnen 1 à 2 uur in Hasselt ter plaatse te zijn. Wij zijn 24/7 bereikbaar, ook in het weekend en op feestdagen. Geen voorrijkosten binnen Hasselt.",
    },
    {
      question: "Wat kost een septische put ledigen in Hasselt?",
      answer: "De prijs voor het ledigen van een septische put in Hasselt hangt af van de grootte van de put en de toegankelijkheid. Riory werkt met transparante, vaste prijzen. Bel +32 472 50 28 14 voor een snelle prijsindicatie op maat.",
    },
    {
      question: "Wat kost een ontstopping in Hasselt?",
      answer: "Riory werkt met vaste, transparante prijzen — geen verrassing op de factuur. Voor een duidelijke prijsschatting kunt u onze prijscalculator raadplegen of bellen op +32 472 50 28 14.",
    },
    {
      question: "Bedient Riory ook de deelgemeenten van Hasselt?",
      answer: "Absoluut. Wij bedienen heel Hasselt inclusief Kermt, Kuringen, Stevoort, Wimmertingen, Sint-Lambrechts-Herk en alle omliggende wijken. Geen voorrijkosten binnen de gemeente.",
    },
  ],
  nearbyAreas: ["Genk", "Zonhoven", "Diepenbeek", "Herk-de-Stad", "Lummen"],
};

const commonProblems = [
  "Verstopte WC die niet meer doorspoelt",
  "Trage of verstopte gootsteen en keukenafvoer",
  "Doucheputje verstopt door haren en zeepresten",
  "Rioollucht in huis, kelder of garage",
  "Volle septische put of beerput die overloopt",
  "Kelder onder water na hevige regenval",
  "Verstopte regenput of dakgoot",
  "Terugkerende verstoppingen door wortels of vetprop",
];

const APPOINTMENT_URL = "https://riory.be/afspraak";

function App() {
  return (
    <>
      <Navbar />
      <section className="pt-20 md:pt-24 pb-24 md:pb-20 bg-background min-h-screen">
        <div className="section-container px-4 md:px-8">
          {/* Hero */}
          <div className="relative rounded-xl overflow-hidden bg-charcoal p-6 md:p-12 mb-8 md:mb-12">
            <img
              src={heroDesktop}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/30" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-primary mb-3">
                <MapPin className="w-5 h-5" />
                <span className="font-heading font-semibold text-sm uppercase tracking-wider">
                  {hasselt.city}, Limburg
                </span>
              </div>
              <h1 className="text-2xl md:text-4xl font-heading font-bold text-white uppercase leading-tight mb-4 md:mb-6">
                {hasselt.h1}
              </h1>

              <div className="flex flex-row items-center gap-2 sm:gap-3 mb-4">
                <Button variant="cta" size="default" className="rounded-full text-xs md:text-base px-4 md:px-6 h-9 md:h-11" asChild>
                  <a href={APPOINTMENT_URL}>Maak een afspraak</a>
                </Button>
                <a
                  href="tel:+32472502814"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 md:px-6 md:py-3 rounded-full bg-[hsl(var(--urgent))] text-[hsl(var(--urgent-foreground))] font-heading font-bold text-[11px] md:text-sm uppercase tracking-wider shadow-[0_0_20px_hsl(var(--urgent)/0.6)] hover:shadow-[0_0_30px_hsl(var(--urgent)/0.8)] transition-shadow"
                >
                  <Phone className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  <span className="hidden sm:inline">Bellen </span>0472 50 28 14
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 md:gap-x-4 gap-y-1 text-white/80 text-[11px] md:text-sm font-heading">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 text-primary" />
                  24/7 beschikbaar
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star className="w-3 h-3 md:w-3.5 md:h-3.5 text-yellow-400 fill-yellow-400" />
                  4.9 Google reviews
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 md:w-3.5 md:h-3.5 text-primary" />
                  Verzekerd &amp; gecertificeerd
                </span>
              </div>
            </div>
          </div>

          {/* Intro + why choose us + fotos */}
          <div className="max-w-5xl mx-auto mb-12 md:mb-16 grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <div className="mb-6 space-y-4">
                <p className="text-lg md:text-xl font-heading font-bold text-foreground leading-snug">
                  {hasselt.introLead}
                </p>
                <p className="text-base md:text-lg text-muted-foreground font-body leading-relaxed">
                  {hasselt.intro}
                </p>
                <p className="text-base md:text-lg text-muted-foreground font-body leading-relaxed">
                  {hasselt.introExtra}
                </p>
              </div>

              <h2 className="text-lg md:text-xl font-heading font-bold text-foreground mb-4">
                Waarom Riory in {hasselt.city}?
              </h2>
              <ul className="space-y-2.5">
                {hasselt.whyChooseUs.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base text-foreground font-body">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { src: fotoOntstopping, alt: `Ontstoppingsdienst aan het werk in ${hasselt.city}` },
                { src: fotoCamera, alt: `Camera-inspectie riolering in ${hasselt.city}` },
                { src: fotoSeptisch, alt: `Septische put ledigen in ${hasselt.city}` },
                { src: fotoRegenput, alt: `Regenput reinigen en leegpompen in ${hasselt.city}` },
              ].map((img) => (
                <img
                  key={img.alt}
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-32 md:h-44 object-cover rounded-xl border border-border"
                />
              ))}
              <img
                src={rioryVan}
                alt={`Riory servicewagen onderweg naar een klant in ${hasselt.city}`}
                loading="lazy"
                className="col-span-2 w-full h-32 md:h-44 object-cover rounded-xl border border-border"
              />
            </div>
          </div>

          {/* Diensten */}
          <div className="max-w-4xl mx-auto mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-6">
              Onze diensten in {hasselt.city}
            </h2>
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              {hasselt.services.map((svc) => (
                <div key={svc.title} className="bg-card border border-border rounded-xl overflow-hidden flex flex-col">
                  <img src={svc.image} alt={`${svc.title}`} loading="lazy" className="w-full h-40 md:h-48 object-cover" />
                  <div className="p-5 md:p-6 flex flex-col flex-1">
                    <h3 className="text-base md:text-lg font-heading font-bold text-foreground mb-2">{svc.title}</h3>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4 flex-1">{svc.description}</p>
                    <Button variant="outline" size="sm" className="rounded-full gap-2 self-start" asChild>
                      <a href={APPOINTMENT_URL}>
                        Meer weten <ArrowRight className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-6">
              Veelgestelde vragen — {hasselt.city}
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {hasselt.faq.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left font-heading font-semibold text-foreground">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground font-body leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Veelvoorkomende problemen */}
          <div className="max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-4">
              Veelvoorkomende problemen die wij oplossen in {hasselt.city}
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {commonProblems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm md:text-base text-muted-foreground font-body">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* In de buurt */}
          <div className="max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-4">
              Ook actief in de buurt van {hasselt.city}
            </h2>
            <div className="flex flex-wrap gap-2">
              {hasselt.nearbyAreas.map((area) => (
                <a
                  key={area}
                  href="https://riory.be"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-card hover:bg-accent text-sm font-heading font-semibold text-foreground transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  {area}
                </a>
              ))}
            </div>
          </div>

          {/* Werkgebied kaart */}
          <MapSection />

          {/* Reviews */}
          <div className="max-w-4xl mx-auto mb-12 md:mb-16">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-6 text-center">
              Wat klanten in Hasselt over ons zeggen
            </h2>
            <ReviewsSection />
          </div>

          {/* Slot-CTA */}
          <div className="max-w-3xl mx-auto mb-8 md:mb-10 text-center">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3">
              Direct een vakman nodig in Hasselt?
            </h2>
            <p className="text-base text-muted-foreground font-body mb-6">
              Bel ons meteen op of vraag online een afspraak aan.
            </p>
          </div>

          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 justify-center">
            <Button variant="cta" size="lg" className="rounded-full" asChild>
              <a href={APPOINTMENT_URL}>Maak een afspraak</a>
            </Button>
            <a
              href="tel:+32472502814"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[hsl(var(--urgent))] text-[hsl(var(--urgent-foreground))] font-heading font-bold text-sm uppercase tracking-wider shadow-[0_0_20px_hsl(var(--urgent)/0.6)] hover:shadow-[0_0_30px_hsl(var(--urgent)/0.8)] transition-shadow"
            >
              <AlertTriangle className="w-4 h-4" />
              Bellen: 0472 50 28 14
            </a>
          </div>
        </div>
      </section>
      <Footer />
      <StickyCallBar />
    </>
  );
}

export default App;
