import { useState } from "react";
import type { Invitation } from "../access";

type FAQSectionProps = {
  invitation: Invitation;
};

type FAQ = {
  question: string;
  answer: React.ReactNode;
  dinnerOnly?: boolean;
  dinnerAnswer?: React.ReactNode;
};

const PICKUP_POINT_ADDRESS =
  "The Arts House At The Old Parliament,1 Old Parliament Lane 179429";
const PICKUP_POINT_MAPS_URL =
  "https://www.google.com/maps/place/The+Arts+House+at+the+Old+Parliament/@1.2886165,103.8485362,17z/data=!3m2!4b1!5s0x31da1909fb8c2a75:0x1d36079b09830d00!4m6!3m5!1s0x31da1909f441d265:0xe3a5b3f1fa3f904!8m2!3d1.2886111!4d103.8511111!16zL20vMDdsanNu?entry=ttu&g_ep=EgoyMDI2MDkxNi4wIKXMDSoASAFQAw%3D%3D";
const PARLIAMENT_CARPARK_ADDRESS = "Parliament House Car Park";
const PARLIAMENT_CARPARK_MAPS_URL =
  "https://www.google.com/maps/place/Parliament+House+Car+Park/@1.2898145,103.849991,19z/data=!4m6!3m5!1s0x31da1909fea45187:0x79d14a21d801ab31!8m2!3d1.2897188!4d103.850522!16s%2Fg%2F11tjbvhllv?entry=ttu&g_ep=EgoyMDI2MDkxNi4wIKXMDSoASAFQAw%3D%3D";
const SIX_BATTERY_ADDRESS = "Six Battery Road";
const SIX_BATTERY_URL =
  "https://www.google.com/maps/place/Six+Battery+Road/@1.285506,103.8513147,20.05z/data=!3m1!5s0x31da1908e9d08e87:0xf950da0e589f0aa5!4m6!3m5!1s0x31da190969fd9013:0xfcdfb9c8894a6e2b!8m2!3d1.28544!4d103.8518701!16s%2Fg%2F1pt_ykzn8?entry=ttu&g_ep=EgoyMDI2MDkxNi4wIKXMDSoASAFQAw%3D%3D";

const DinnerParkingAnswer = () => (
  <div className="space-y-4">
    <div>
      <p className="font-body font-bold ">Parking</p>
      <ul className="mt-1 space-y-2 font-body leading-relaxed">
        <li>
          <a
            href={PARLIAMENT_CARPARK_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center font-body text-xs underline decoration-secondary/40 underline-offset-2 transition-opacity hover:opacity-70 sm:text-sm"
          >
            {PARLIAMENT_CARPARK_ADDRESS} ($2.43 for 4hrs after 6pm Saturday)
          </a>
        </li>
        <li>
          <a
            href={SIX_BATTERY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center font-body text-xs underline decoration-secondary/40 underline-offset-2 transition-opacity hover:opacity-70 sm:text-sm"
          >
            {SIX_BATTERY_ADDRESS} (Formerly standard chartered building, $3.80
            per entry on Saturday)
          </a>
        </li>
      </ul>
    </div>

    <div>
      <p className="font-body text-sm font-bold sm:text-base">
        Taxi & Car Pick-Up/Drop-Off Points
      </p>
      <p className="font-body text-xs">
        We highly recommend to dropoff the guests here before parking,
        especially the elderly or if it's raining.
      </p>

      <a
        href={PICKUP_POINT_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-flex items-center font-body text-xs underline decoration-secondary/40 underline-offset-2 transition-opacity hover:opacity-70 sm:text-sm"
      >
        {PICKUP_POINT_ADDRESS}
      </a>
    </div>

    <div>
      <p className="font-body text-sm font-bold sm:text-base">
        Public Transport
      </p>
      <p className="mt-1 font-body text-xs">
        MRT @ Raffles Place Station, Exit H — 5 min walk
      </p>
    </div>
    <p className="font-body text-sm">
      {" "}
      **Note that there is no fully sheltered path to the restaurant, do bring
      an umbrella if its rainy or really hot!{" "}
    </p>
  </div>
);

const faqs: FAQ[] = [
  {
    question: "What attire to wear for the mass?",
    answer:
      "As the Mass is a celebration, we kindly ask that everyone comes in modest attire (eg avoid shorts, flipflops and lowcut tops).",
  },
  {
    question: "Where is the lunch at?",
    answer:
      "Lunch will be held at the church canteen with catering and coffee!",
  },
  {
    question: "Transport to the church?",
    answer:
      "There are lots of parking spaces available directly at the church venue. The church is directly connected to the Brown Line Upper Thomson MRT, Exit 3.",
  },
  {
    question: "Where to park for the dinner venue?",
    answer: <DinnerParkingAnswer />,
    dinnerOnly: true,
  },
  {
    question: "Can I bring a plus one?",
    answer: "Of course! Plus ones are welcome!!",
    dinnerAnswer:
      "Plus ones are welcome to join for mass & lunch. For dinner, we're keeping things intimate, so plus ones are limited to married partners only!",
  },
];

const FAQSection = ({ invitation }: FAQSectionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visibleFaqs = faqs
    .filter((faq) => !faq.dinnerOnly || invitation.hasDinnerAccess)
    .map((faq) => ({
      ...faq,
      answer:
        invitation.hasDinnerAccess && faq.dinnerAnswer
          ? faq.dinnerAnswer
          : faq.answer,
    }));

  const toggleFAQ = (index: number) => {
    setOpenIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <section className="flex min-h-screen flex-col items-center bg-primary px-6 py-12 text-secondary sm:px-8 sm:py-16">
      {/* Title */}
      <h1 className="font-heading text-3xl sm:text-4xl">FAQ</h1>

      {/* FAQ list */}
      <div className="mt-10 w-full max-w-md sm:mt-12">
        {visibleFaqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={faq.question} className="border-b border-secondary/40">
              {/* Question */}
              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-body text-sm sm:text-base">
                  {faq.question}
                </span>
                <span className="shrink-0 font-body text-lg">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {/* Answer */}
              {isOpen && (
                <div className="pb-5 pr-6">
                  {typeof faq.answer === "string" ? (
                    <p className="font-body text-sm leading-relaxed sm:text-base">
                      {faq.answer}
                    </p>
                  ) : (
                    faq.answer
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQSection;
