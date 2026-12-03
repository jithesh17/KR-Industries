import background from "../../assets/images/home/background.jpg";
import Container from "../common/Container";
import person1 from "../../assets/images/home/person1.png";
import person2 from "../../assets/images/home/person2.png";
import person3 from "../../assets/images/home/person3.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Mr.John doe",
      role: "CLIENTS",
      image: person1,
      review:
        "we have partenered with KR industries for several bulk wooden supply projects.their materilass are always hoghh grade  ,well-finished ,and delivered on time.",
    },
    {
      id: 2,
      name: "Mr.Krishna moorthy",
      role: "CLIENTS",
      image: person2,
      review:
        "we have partenered with  KR industries for severssl bulk wooden suppply projects worth 1 crore .their materilass are always hoghh grade  ,well-finished ,and delivered on time. and team is well productive ",
    },
    {
      id: 3,
      name: "Mr.Alexander Harish",
      role: "CLIENTS",
      image: person3,
      review:
        "we have parteneredwith KR industries for severssl bulk wooden suppply projects.their materilass are always hoghh grade  ,well-finished ,and delivered on time.",
    },

    {
      id: 4,
      name: "Mr.Alex pandian",
      role: "CLIENTS",
      image: person1,
      review:
        "we have parteneredwith KR industries for severssl bulk wooden suppply projects.their materilass are always hoghh grade  ,well-finished ,and delivered on time.",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-bottom bg-no-repeat bg-cover"
        style={{
          backgroundImage: `url(${background})`,
        }}
      />

      {/* Soft White and Light Pink Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#FFF8FA]/100 to-[#FCEEF2]/60" />

      {/* Section Content */}
      <div className="relative z-10">
        <Container>
          <div className="text-center">
            <p className="font-inter text-sm text-gray-500">Testimonials</p>

            <h2 className="mx-auto mt-3 max-w-xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
              Our Clients Feedback & Best Review for us
            </h2>
          </div>

          <div className="mt-10 w-full min-w-0">
            <Swiper
              modules={[Navigation, Autoplay]}
              navigation
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              loop={true}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 3,
                },
              }}
              className="mt-10 w-full min-w-0"
              style={{ width: "100%" }}
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.id} className="h-[400px] py-3">
                  <div
                    key={item.id}
                    className="flex h-full flex-col overflow-hidden rounded-xl bg-white px-6 py-8 text-center shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl cursor-pointer"
                  >
                    <div className="mb-5 flex justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((Stars) => {
                        return (
                          <span key={Stars} className="text-xl text-[#946603]">
                            ★
                          </span>
                        );
                      })}
                    </div>

                    <p className="mx-auto h-[140px] w-full max-w-xs overflow-y-auto text-sm leading-relaxed text-gray-500">
                      "{item.review}"
                    </p>

                    <img
                      src={item.image}
                      alt={item.name}
                      className="mx-auto mt-6 h-15 w-15 rounded-full object-cover"
                    />

                    <div className="mt-4">
                      <h3 className="font-inter text-sm font-semibold text-gray-800">
                        {item.name}
                      </h3>

                      <p className="mt-2 font-inter text-xs text-gray-400">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default TestimonialsSection;
