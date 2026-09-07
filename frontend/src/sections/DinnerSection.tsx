import dinnerPhoto2 from "../assets/images/dinnerPhoto2.png";

const schedule = [
  "6.30pm Guests to arrive",
  "7.00pm Walk-in",
  "10.00pm End",
];

const VENUE_NAME = "Empress";
const VENUE_ADDRESS = "1 Empress Place, S(179555)";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${VENUE_NAME}, ${VENUE_ADDRESS}`,
)}`;

const DinnerSection = () => {
  return (
    <section className="flex flex-col items-center bg-primary px-6 py-12 text-secondary sm:px-8 sm:py-16">
      {/* Dinner image */}
      <img
        src={dinnerPhoto2}
        alt=""
        className="mb-3 w-44 sm:w-44 text-secondary"
      />

      {/* Title */}
      <h1 className="font-heading text-3xl sm:text-4xl">
        dinner
      </h1>

      {/* Venue */}
      <div className="mt-7 text-center sm:mt-9">
        <h2 className="font-heading text-xl sm:text-2xl">
          venue
        </h2>

        <p className="mt-4 font-body text-base sm:mt-5 sm:text-lg">{VENUE_NAME}</p>

        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex items-center font-body text-xs underline decoration-secondary/40 underline-offset-2 transition-opacity hover:opacity-70 sm:text-sm"
        >
          {VENUE_ADDRESS}
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      {/* Schedule */}
      <div className="mt-9 w-full sm:mt-12">
        <h2 className="text-center font-heading text-xl sm:text-2xl">
          schedule
        </h2>

        <div className="relative mx-auto mt-6 w-fit sm:mt-7">
          {/* Vertical line */}
          <div className="absolute bottom-2 left-[5px] top-2 w-px bg-secondary" />

          <div className="space-y-4 sm:space-y-5">
            {schedule.map((item) => (
              <div
                key={item}
                className="relative flex items-center gap-5"
              >
                {/* Timeline circle */}
                <div className="z-10 h-3 w-3 shrink-0 rounded-full border border-secondary bg-primary" />

                {/* Schedule text */}
                <p className="font-body text-sm sm:text-base">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dress code */}
      <div className="mt-10 text-center sm:mt-12">
        <h2 className="font-heading text-xl sm:text-2xl">
          dress code
        </h2>

        <p className="mt-5 font-body text-sm sm:mt-6 sm:text-base">
          not prettier than carina
        </p>
      </div>
    </section>
  );
};

export default DinnerSection;