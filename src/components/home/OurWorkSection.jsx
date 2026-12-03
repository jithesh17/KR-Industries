
import Container from "../common/Container";
import women from "../../assets/images/home/women.png";
import warehouse from "../../assets/images/home/warehouse.png";
import { CheckCircle2, Play } from "lucide-react";

const OurWorkSection = () => {
  const commitments = [
    "Full Designing Idea",
    "Material Choosing Plan",
    "24 Hours Support",
    "24 Hours Support",
  ];

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="space-y-6">

          {/* Top Row */}
          <div className="grid grid-cols-1 items-center gap-5 rounded-xl border border-transparent border-gray-300 p-3 sm:p-4 md:grid-cols-[240px_1fr] md:gap-6 lg:grid-cols-[280px_1fr]">

            {/* Woman Image */}
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl md:aspect-square">
              <img
                src={women}
                alt="Woman working with wooden materials"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            {/* Heading */}
            <div className="px-2 py-3 sm:px-4 md:px-2">
              <p className="font-inter text-xs text-gray-400 sm:text-sm">
                Work And Craftsmanship
              </p>

              <h2 className="mt-3 max-w-3xl font-inter text-2xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
                Let's Explore How Our Team Delivers the Best in Wooden Craft
                and Interior Solutions
              </h2>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 gap-5 rounded-xl border border-transparent border-gray-300 p-3 sm:p-4 md:grid-cols-2 lg:grid-cols-[1fr_1fr_260px] lg:gap-6">

            {/* Our Work Committed */}
            <div className="flex flex-col justify-center p-2 sm:p-3">
              <h3 className="font-inter text-base font-semibold text-gray-900">
                Our Work Committed
              </h3>

              <p className="mt-3 font-inter text-xs leading-relaxed text-gray-500 sm:text-sm">
                Our work is committed to excellence in the wooden industry,
                combining skilled craftsmanship with creative designs to
                bring high-quality wooden solutions to life. Whether it's
                interior fittings, custom furniture, or architectural
                woodwork, we take pride in delivering durable, beautiful,
                and functional creations that stand the test of time.
              </p>
            </div>

            {/* Quote and Commitments */}
            <div className="flex flex-col justify-center rounded-xl bg-[#F8F8F8] p-5 sm:p-6">
              <p className="font-inter text-sm font-medium italic leading-relaxed text-gray-800">
                "Lorem ipsum dolor sit amet consectetur labore et dolore"
              </p>

              <div className="mt-5 space-y-3">
                {commitments.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle2
                      size={15}
                      className="shrink-0 text-[#946603]"
                    />

                    <span className="font-inter text-xs text-gray-600">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Warehouse Image */}
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl sm:aspect-video lg:aspect-[3/4]">
              <img
                src={warehouse}
                alt="KR Industries warehouse and wooden products"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Play Button */}
              <button
                type="button"
                aria-label="Play warehouse video"
                className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-gray-800 shadow-lg transition-transform duration-300 hover:scale-110"
              >
                <Play size={20} fill="currentColor" />
              </button>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
};

export default OurWorkSection;
