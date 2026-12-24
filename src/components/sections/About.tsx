
const aboutItems = [
  {
    number: "01",
    title: "1:1 Mentorship",
    description:
      "Get guidance from industry mentors on your ideas, technology choices, development and pitching.",
    accent: "from-purple-500 to-fuchsia-500",
  },
  {
    number: "02",
    title: "Bootcamps & Workshops",
    description:
      "Learn through expert-led sessions, practical workshops and hands-on AI experiences.",
    accent: "from-pink-500 to-rose-500",
  },
  {
    number: "03",
    title: "Resources & Recognition",
    description:
      "Access learning resources, certificates, recognition and opportunities to grow.",
    accent: "from-orange-400 to-pink-500",
  },
  {
    number: "04",
    title: "A National Community",
    description:
      "Connect with women innovators, mentors and changemakers from across India.",
    accent: "from-violet-500 to-indigo-500",
  },
];

const About = () => {
  return (
    <section id="about" className="section-pad">
      <div className="shell">

        {/* Section heading */}

        <div className="mb-12 text-center">
          <p className="eyebrow mb-4">
            GET TO KNOW US
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            About <span className="gradient-text">WitchHunt 2.0</span>
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">
            WitchHunt empowers women and girls across India to
            build practical AI solutions for real-world challenges.
            Through mentorship, learning and collaboration, we turn
            innovative ideas into meaningful impact.
          </p>
        </div>

        {/* Four square cards in one row */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {aboutItems.map((item) => (
            <div
              key={item.number}
              className="card-base card-hover relative flex aspect-square flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7"
            >
              {/* Decorative accent */}

              <div
                className={`absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-gradient-to-br ${item.accent} opacity-10`}
              />

              {/* Number */}

              <div className="relative z-10">
                <span className="text-4xl font-bold gradient-text">
                  {item.number}
                </span>
              </div>

              {/* Content */}

              <div className="relative z-10">
                <div
                  className={`mb-4 h-1 w-12 rounded-full bg-gradient-to-r ${item.accent}`}
                />

                <h3 className="mb-3 text-xl font-bold leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
