
import Container from "../common/Container";
import learnMoreImage from "../../assets/images/home/learnmore.png";

const LearnMoreSection = () => {
  const features = [
    {
      id: 1,
      title: "Creative Work",
      description: "We create innovative wooden designs with attention to detail.",
    },
    {
      id: 2,
      title: "Quality Craftsmanship",
      description: "Every product reflects precision and excellent craftsmanship.",
    },
    {
      id: 3,
      title: "Custom Solutions",
      description: "We deliver wooden solutions tailored to your requirements.",
    },
  ];

  return (
    <section className="overflow-hidden bg-[#FAFAFA] py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_320px]">

          {/* Left Content */}
          <div className="min-w-0">

            {/* Heading */}
            <div>
              <p className="font-inter text-xs font-medium tracking-wide text-gray-400 sm:text-sm">
                Learn More
              </p>

              <h2 className="mt-3 max-w-3xl font-inter text-2xl font-bold leading-tight text-gray-900 sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[42px]">
                We Craft the Finest Creativity to Deliver the Best in Wooden Interiors.
              </h2>
            </div>

            {/* Description and Features */}
            <div className="mt-7 grid grid-cols-1 gap-7 sm:mt-9 sm:grid-cols-2 sm:gap-6 lg:gap-8">

              {/* Description Card */}
              <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6 lg:p-7">
                <div className="h-1 w-16 rounded-full bg-[#946603]" />

                <p className="mt-5 font-inter text-sm leading-7 text-gray-500">
                  We blend creativity with craftsmanship to deliver
                  exceptional wooden interiors that elevate every space.
                  From elegant furniture to custom woodwork, our designs
                  reflect innovation, precision, and a deep respect for
                  natural materials.
                </p>
              </div>

              {/* Features */}
              <div className="flex flex-col justify-center gap-5 sm:gap-6">
                {features.map((item) => (
                  <div key={item.id}>
                    <h3 className="font-inter text-base font-semibold text-gray-900 sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 font-inter text-sm leading-relaxed text-gray-500">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Right Image */}
          <div className="mx-auto w-full max-w-[360px] sm:max-w-[420px] lg:max-w-none">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl">
              <img
                src={learnMoreImage}
                alt="Worker selecting wooden materials"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-in-out hover:scale-110"
              />
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default LearnMoreSection;
