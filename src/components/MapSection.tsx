const MapSection = () => {
  return (
    <div className="max-w-3xl mx-auto mb-12 md:mb-16">
      <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-4">
        Ons werkgebied in Hasselt
      </h2>
      <div className="rounded-xl overflow-hidden border border-border h-72 md:h-96">
        <iframe
          title="Werkgebied Riory in Hasselt"
          src="https://www.google.com/maps?q=Hasselt,+Limburg,+Belgi%C3%AB&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <p className="text-sm text-muted-foreground font-body mt-3">
        Riory is actief in heel Hasselt, inclusief Kermt, Kuringen, Stevoort, Wimmertingen
        en Sint-Lambrechts-Herk. Hoofdkantoor in Bilzen-Hoeselt, doorgaans binnen 1 à 2 uur
        ter plaatse.
      </p>
    </div>
  );
};

export default MapSection;
