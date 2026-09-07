import massPhoto from "../assets/images/massPhoto.png";

const schedule = [
  "10.45am registration opens",
  "11.15am guests to be seated",
  "11.30am mass commences",
  "12.30pm lunch @ canteen",
];

const VENUE_NAME = "Church of the Holy Spirit";
const VENUE_ADDRESS = "248 Upper Thomson Road";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${VENUE_NAME}, ${VENUE_ADDRESS}`,
)}`;

const MassSection = () => {
  return (
    <section className="flex flex-col items-center bg-primary px-6 py-12 text-secondary sm:px-8 sm:py-16">
      {/* Church image */}
      <img
        src={massPhoto}
        alt=""
        className="mb-3 w-10 sm:w-12"
      />

      {/* Title */}
      <h1 className="font-heading text-3xl sm:text-4xl">
        wedding mass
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
      <div className="mt-9 w-full max-w-sm sm:mt-12">
        <h2 className="text-center font-heading text-xl sm:text-2xl">
          schedule
        </h2>

        <div className="relative mt-6 sm:mt-7 mx-auto w-fit">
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
          Smart Casual
        </p>
      </div>
    </section>
  );
};

export default MassSection;