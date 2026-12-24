
import Hero from "../Hero";
import About from "../About";
import Partners from "../Partners";

import { Roadmap } from "../Roadmap";
import { Faqs } from "../Faqs";
import { SectionHeading } from "../../ui/SectionHeading";

const phases = [
  {
    number: "01",
    title: "Discover the Challenge",
    description:
      "Explore the challenge, understand the problem areas and discover how technology can create meaningful change.",
    status: "COMING SOON",
  },
  {
    number: "02",
    title: "Build Your Team",
    description:
      "Connect with passionate innovators, find teammates and start shaping your ideas.",
    status: "UP NEXT",
  },
  {
    number: "03",
    title: "Registration Opens",
    description:
      "Get ready to register, choose your track and begin your WitchHunt journey.",
    status: "COMING SOON",
  },
];

const PreRegistration = () => {
  return (
    <>
      {/* HERO */}
      <Hero />

      {/* ABOUT */}
      <About />

      {/* UPCOMING PHASES */}
      <section
        id="phases"
        className="section-pad bg-muted/30"
      >
        <div className="shell">
          <SectionHeading
            eyebrow="YOUR JOURNEY BEGINS"
            title="Three Steps. One Big Opportunity."
            subtitle="Get ready for WitchHunt 2.0. Here's what to expect before registrations officially open."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {phases.map((phase) => (
              <div
                key={phase.number}
                className="card-base card-hover p-6"
              >
                <div className="gradient-text mb-6 text-4xl font-bold">
                  {phase.number}
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {phase.title}
                </h3>

                <p className="text-sm leading-relaxed">
                  {phase.description}
                </p>

                <div className="mt-6">
                  <span className="eyebrow">
                    {phase.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section id="roadmap">
        <Roadmap />
      </section>

      {/* FAQS */}
      <section id="faqs">
        <Faqs />
      </section>

      {/* PARTNERS */}
      <Partners />
    </>
  );
};

export default PreRegistration;
