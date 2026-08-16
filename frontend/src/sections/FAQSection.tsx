import { useState } from "react";

const faqs = [
  {
    question: "What attire to wear for the mass?",
    answer:
      "As the Mass is a solemn celebration, we kindly ask that everyone comes in modest attire. Basically, please leave the slippers, crop tops, low-cut tops and shorts at home guysss",
  },
  {
    question: "Where is the lunch at?",
    answer:
      "Lunch will be held at the church canteen and yes it will be air conditioned!",
  },
  {
    question: "Where to park?",
    answer:
      "There are lots of parking spaces available at the church venue.",
  },
  {
    question: "Can I bring a plus one?",
    answer:
      "Of course! Plus ones are invited for the Mass and lunch after.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index,
    );
  };

  return (
    <section className="flex min-h-screen flex-col items-center bg-primary px-6 py-12 text-secondary sm:px-8 sm:py-16">
      {/* Title */}
      <h1 className="font-heading text-3xl sm:text-4xl">
        FAQ
      </h1>

      {/* FAQ list */}
      <div className="mt-10 w-full max-w-md sm:mt-12">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={faq.question}
              className="border-b border-secondary/40"
            >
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
                  <p className="font-body text-sm leading-relaxed sm:text-base">
                    {faq.answer}
                  </p>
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