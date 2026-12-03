import Container from "../common/Container";
import faqImage from "../../assets/images/home/FAQ.png";
import { useState } from "react";
const faqItems = [
  {
    id: 1,
    question: "How to get consultation?",
    answer:
      "You can contact our team through our website or email to discuss your requirements.",
  },
  {
    id: 2,
    question: "What products does KR Industries offer?",
    answer:
      "We offer a range of quality wooden products for packaging and industrial requirements.",
  },
  {
    id: 3,
    question: "Do you provide international shipping?",
    answer:
      "Please contact our team to discuss shipping availability and delivery options.",
  },
  {
    id: 4,
    question: "How can I request a quotation?",
    answer:
      "Share your product requirements and quantity with our team to request a quotation.",
  },
];
const FAQSection = () => {
  const [activeFAQ, setActiveFAQ] = useState(null);
  return (
    <section className="bg-[#FAFAFA] py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left Side */}
          <div>
            <p className="font-inter text-xs text-gray-400">Question Answer</p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Frequently Asked
              <br />
              Question
            </h2>

            <img
              src={faqImage}
              alt="Frequently asked questions"
              className="mt-6 h-[220px] w-full rounded-2xl object-cover sm:h-[260px] lg:h-[300px]"
            />
          </div>

          {/* Right Side */}
          <div>
            <p className="mb-6 font-inter text-sm leading-relaxed text-gray-500">
              Here are some frequently asked questions ...which might give
              answer to your questions
            </p>

            <div className="space-y-4">
              {faqItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-full bg-white px-6 py-5 shadow-sm"
                >
                  <button
                    onClick={() =>
                      setActiveFAQ(activeFAQ === item.id ? null : item.id)
                    }
                    className="flex w-full items-center justify-between text-left"
                  >
                    <span className="font-inter text-sm font-semibold text-gray-800">
                      {item.question}
                    </span>

                    <span className="text-xl text-[#946603]">
                      {activeFAQ === item.id ? "−" : "+"}
                    </span>
                  </button>

                  {activeFAQ === item.id && (
                    <p className="mt-4 border-t border-gray-100 pt-4 text-sm leading-relaxed text-gray-500">
                      {item.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FAQSection;
