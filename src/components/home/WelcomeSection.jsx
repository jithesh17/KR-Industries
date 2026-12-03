
import Container from "../common/Container";
import welcome1 from "../../assets/images/home/welcome1.png";
import welcome2 from "../../assets/images/home/welcome2.png";
import { Phone, CalendarDays, Zap } from "lucide-react";

const WelcomeSection = () => {
  const features = [
    {
      id: 1,
      title: "15 Years Of Business",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      icon: CalendarDays,
    },
    {
      id: 2,
      title: "Exclusive Team Work",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      icon: Zap,
    },
  ];

  return (
    <section className="overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-10">

         

{/* Left Image Section */}
<div className="relative mx-auto w-full max-w-[520px] pb-8 pr-2">

  {/* Main Image */}
  <div className="h-[380px] w-full overflow-hidden rounded-2xl sm:h-[480px]">
    <img
      src={welcome1}
      alt="Wooden manufacturing"
      className="h-full w-full object-cover object-center"
    />
  </div>

  {/* Secondary Image */}
  <div className="absolute bottom-0 translate-x-4 right-0 z-10 w-[43%] overflow-hidden rounded-2xl border-[10px] border-white shadow-lg sm:w-[42%]">
    <img
      src={welcome2}
      alt="Wooden packaging products"
      className="aspect-[4/5] w-full object-cover"
    />
  </div>

  {/* Telephone Card */}
  <div className="absolute bottom-4 left-[25%] z-20 flex items-center gap-3 rounded-2xl bg-white px-5 py-5 shadow-xl sm:bottom-6 sm:left-[28%] sm:px-6">

    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#E6A000]">
      <Phone size={23} fill="currentColor" />
    </div>

    <div className="whitespace-nowrap">
      <h3 className="font-inter text-sm font-semibold text-gray-700">
        Telephone
      </h3>

      <p className="mt-1 font-inter text-xs text-gray-500">
        +62 123 456 789
      </p>
    </div>

  </div>

</div>
        


          {/* Right Content Section */}
          <div className="min-w-0">

            {/* Heading */}
            <p className="font-inter text-xs text-gray-400 sm:text-sm">
              Welcome to
            </p>

            <h2 className="mt-2 font-inter text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              KR Industries
            </h2>

            {/* Description */}
            <p className="mt-5 font-inter text-sm leading-relaxed text-gray-500 sm:text-base">
              KR Industries is dedicated to delivering quality wooden
              products and packaging solutions. With a focus on
              craftsmanship, precision, and customer satisfaction,
              we aim to provide reliable solutions for our customers.
            </p>

            {/* Highlighted Quote */}
            <blockquote className="mt-6 border-l-4 border-[#946603] pl-4 font-inter text-sm font-medium italic leading-relaxed text-gray-800 sm:pl-5">
              "Quality craftsmanship and customer satisfaction are
              at the heart of everything we do."
            </blockquote>

            {/* Features */}
            <div className="mt-7 space-y-6">
              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.id} className="flex items-center gap-4">

                    {/* Icon */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F8F8F8] text-[#946603]">
                      <Icon size={21} />
                    </div>

                    {/* Feature Content */}
                    <div className="min-w-0">
                      <h3 className="font-inter text-sm font-semibold text-gray-800 sm:text-base">
                        {item.title}
                      </h3>

                      <p className="mt-1 font-inter text-xs leading-relaxed text-gray-500 sm:text-sm">
                        {item.description}
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
};

export default WelcomeSection;
