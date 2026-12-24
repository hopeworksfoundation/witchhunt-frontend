
const partners = [
  { initials: "HF", name: "HopeWorks Foundation", role: "Organizing Partner" },
  { initials: "AI", name: "AI4India", role: "Event Partner" },
  { initials: "AO", name: "AnitaB.org", role: "Impact Partner" },
  { initials: "H", name: "HEN", role: "Ecosystem Partner" },
  { initials: "IS", name: "Infosys Springboard", role: "Knowledge Accelerator" },
  { initials: "SC", name: "Skills Cafe", role: "Education Partner" },
  { initials: "TK", name: "The Karnataka Digital Economy Mission", role: "Strategic Partner" },
  { initials: "V", name: "VitalEdge", role: "Industry Partner" },
  { initials: "WE", name: "Women 4 Ethical AI", role: "Ethical AI Partner" },
];

function PartnerCard({
  partner,
}: {
  partner: (typeof partners)[number];
}) {
  return (
    <div
      className="flex h-[150px] w-[250px] shrink-0 flex-col items-center justify-center bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[275px]"
      style={{
        borderRadius: "16px",
        border: "1px solid #e5e7eb",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.07)",
      }}
    >
      <div
        className="mb-4 flex h-11 w-11 items-center justify-center bg-gradient-to-br from-fuchsia-500 to-orange-400 text-sm font-bold text-white"
        style={{ borderRadius: "12px" }}
      >
        {partner.initials}
      </div>

      <h3 className="text-sm font-bold text-gray-900">
        {partner.name}
      </h3>

      <p className="mt-1 text-xs text-gray-500">
        {partner.role}
      </p>
    </div>
  );
}

const Partners = () => {
  return (
    <section
      id="partners"
      className="section-pad overflow-hidden bg-background"
    >
      <div className="shell">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow mb-4">PARTNERS</p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="gradient-text">
              Powered by Our Partners
            </span>
          </h2>

          <p className="mt-4 text-muted-foreground">
            Organizations championing women in technology
            and AI for social impact.
          </p>
        </div>
      </div>

      {/* Right-to-left continuous marquee */}

      <div className="partners-marquee w-full">
        <div className="partners-marquee-track">

          {/* First set of partner cards */}

          <div className="partners-marquee-group">
            {partners.map((partner) => (
              <PartnerCard
                key={partner.name}
                partner={partner}
              />
            ))}
          </div>

          {/* Duplicate set for seamless looping */}

          <div
            className="partners-marquee-group"
            aria-hidden="true"
          >
            {partners.map((partner) => (
              <PartnerCard
                key={partner.name}
                partner={partner}
              />
            ))}
          </div>

        </div>
      </div>

      <style>{`
        .partners-marquee {
          overflow: hidden;
          width: 100%;
        }

        .partners-marquee-track {
          display: flex;
          width: max-content;
          animation: partners-scroll 40s linear infinite;
          will-change: transform;
        }

        .partners-marquee-group {
          display: flex;
          flex-shrink: 0;
          gap: 20px;
          padding-right: 20px;
        }

        .partners-marquee:hover .partners-marquee-track {
          animation-play-state: paused;
        }

        @keyframes partners-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .partners-marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Partners;
