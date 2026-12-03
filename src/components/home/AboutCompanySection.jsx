
import Container from "../common/Container";
import workshop from "../../assets/images/home/workshop.png";

const AboutCompanySection = () => {
  const points = [
    "Customer Satisfaction",
    "Incremental Improvements for better pricing",
    "On time delivery",
    "Good Performance",
    "High Quality",
  ];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">

          {/* Left Image */}
          <div className="overflow-hidden rounded-2xl">
            <img
              src={workshop}
              alt="Worker manufacturing wooden products"
              className="h-[260px] w-full object-cover transition-transform duration-500 ease-in-out hover:scale-110 sm:h-[350px] lg:h-[380px]"
            />
          </div>

          {/* Right Content */}
          <div>
            <p className="font-inter text-sm text-gray-400">
              Stay Tuned
            </p>

            <h2 className="mt-3 font-inter text-2xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
              Serving Our Clients for
              <br className="hidden sm:block" />
              more than 39 Years
            </h2>

            <p className="mt-4 font-inter text-sm leading-relaxed text-gray-500">
              To delight our customers by ensuring Quality, Cost and Delivery
              on Supply to entire satisfaction of esteemed customers.
            </p>

            {/* Features List */}
            <ul className="mt-2 list-disc space-y-1 pl-5 font-inter text-sm text-gray-500">
              {points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default AboutCompanySection;
