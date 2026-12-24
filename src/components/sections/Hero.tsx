
import { useEffect, useState } from "react";

const REGISTRATION_DATE = "2027-01-15T09:00:00+05:30";

function getTimeLeft() {
  const difference =
    new Date(REGISTRATION_DATE).getTime() - Date.now();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      expired: true,
    };
  }

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    expired: false,
  };
}

function Countdown() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(getTimeLeft());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: "DAYS", value: time.days },
    { label: "HOURS", value: time.hours },
    { label: "MINUTES", value: time.minutes },
    { label: "SECONDS", value: time.seconds },
  ];

  return (
    <div className="mt-10">
      <p className="eyebrow mb-5">
        {time.expired
          ? "REGISTRATION COUNTDOWN COMPLETE"
          : "REGISTRATION OPENS IN"}
      </p>

      <div className="grid max-w-lg grid-cols-4 gap-3">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="card-glass rounded-xl p-3 text-center sm:p-4"
          >
            <div className="text-2xl font-bold tabular-nums sm:text-4xl">
              {String(unit.value).padStart(2, "0")}
            </div>

            <div className="mt-2 text-[10px] tracking-wider opacity-70 sm:text-xs">
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const Hero = () => {
  return (
    <section
      id="home"
      className="surface-ink section-pad relative overflow-hidden"
    >
      <div className="shell py-12 md:py-20">

        <div className="max-w-4xl text-left">

          {/* Eyebrow */}

          <div className="eyebrow mb-7">
            WOMEN IN TECHNOLOGY CHALLENGE
          </div>

          {/* Main heading */}

          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-5xl md:text-6xl lg:text-7xl">
            Empowering Women
            <br />
            to Build{" "}
            <span className="gradient-text">
              AI Solutions
            </span>
            <br />
            for India.
          </h1>

          {/* Description */}

          <p className="mt-7 max-w-2xl text-base leading-relaxed opacity-80 sm:text-lg">
            Bring your ideas, collaborate with brilliant minds
            and build technology that creates meaningful change.
            Your innovation journey starts here.
          </p>

          {/* CTA buttons */}

          <div className="mt-8 flex flex-wrap justify-start gap-4">
            <a href="#phases" className="btn-brand btn-base">
              Explore the Journey
            </a>

            <a href="#about" className="btn-outline btn-base">
              Discover WitchHunt
            </a>
          </div>

          {/* Countdown */}

          <Countdown />

        </div>
      </div>
    </section>
  );
};

export default Hero;
