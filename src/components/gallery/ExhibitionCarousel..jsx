
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import exhibition1 from "../../assets/images/gallery/exhibition-1.jpg";
import exhibition2 from "../../assets/images/gallery/exhibition-2.jpg";
import exhibition3 from "../../assets/images/gallery/exhibition-3.jpg";

const exhibitionImages = [
  exhibition1,
  exhibition2,
  exhibition3,
  exhibition1,
  exhibition2,
  exhibition3,
];

const ExhibitionCarousel = () => {
  return (
    <section className="overflow-hidden bg-white px-5 py-12 sm:px-8 md:py-16">

      {/* Heading */}
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <h2 className="font-vogun text-2xl font-bold text-[#292929] sm:text-3xl md:text-4xl">
          Exhibition
        </h2>

        <p className="mx-auto mt-2 max-w-xl font-inter text-xs leading-relaxed text-gray-500 sm:text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          In porttitor dictum lectus at ultricies.
        </p>
      </div>

      {/* Carousel */}
      <div className="mx-auto max-w-7xl">
        <Swiper
          modules={[Navigation, Autoplay]}
          slidesPerView={1.5}
          centeredSlides={true}
          spaceBetween={16}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2.5,
              spaceBetween: 18,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
          }}
        >
          {exhibitionImages.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="h-[150px] overflow-hidden rounded-2xl sm:h-[170px] md:h-[190px]">
                <img
                  src={image}
                  alt={`Exhibition ${index + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </section>
  );
};

export default ExhibitionCarousel;
