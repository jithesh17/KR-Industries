import Container from "../common/Container";
import worker from "../../assets/images/home/worker.png";

const WhyChooseUs = () => {
  const features = [
    {
      id: 1,
      title: "Quality Products",
      description:
        "We deliver high-quality wooden products with excellent finishing.",
    },
    {
      id: 2,
      title: "Expert Team",
      description:
        "Our experienced team ensures reliable products and services.",
    },
    {
      id: 3,
      title: "Timely Delivery",
      description: "We make sure your orders reach you on time.",
    },
    {
      id: 4,
      title: "Customer Satisfication",
      description:
        "We focus on building long-term relationships with our customers.",
    },
  ];
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        {/* Heading */}
        <div className="text-center">
          <p className="font-inter text-sm text-gray-400">Why Choose Us</p>

          <h2 className="mx-auto mt-3 max-w-2xl font-inter text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
            Don’t Worry We Give the Best
            <br className="hidden sm:block" />
            Service With Guaranteed quality
          </h2>
        </div>

        {/* Image and feature cards */}
        <div className="mt-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-[280px_1fr] ">
          <div className="mx-auto h-[280px] w-full max-w-[280px] overflow-hidden rounded-2xl">
            <img
              src={worker}
              alt="KR Industries warehouse worker"
              className="h-full w-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
    {features.map((item) => (
      <div
        key={item.id}
        className="rounded-xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      >
        <h3 className="font-inter text-lg font-semibold text-gray-900">
          {item.title}
        </h3>

        <p className="mt-3 font-inter text-sm leading-relaxed text-gray-500">
          {item.description}
        </p>
      </div>
    ))}
  </div>
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
