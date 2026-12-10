import React from "react";
import Container from "../common/Container";
import Button from "../common/Button";

const galleryImages = [
  {
    id: 1,
    src: "/src/assets/images/gallery/gallery-1.jpg",
    className: "col-span-2 row-span-1",
    roundedClass: "rounded-tr-2xl ",
  },
  {
    id: 2,
    src: "/src/assets/images/gallery/gallery-2.jpg",
    className: "col-span-2 row-span-2",
    roundedClass: "rounded-2xl",
  },
  {
    id: 3,
    src: "/src/assets/images/gallery/gallery-3.jpg",
    className: "col-span-1 row-span-1",
    roundedClass: "rounded-tr-2xl ",
  },
  {
    id: 4,
    src: "/src/assets/images/gallery/gallery-4.jpg",
    className: "col-span-1 row-span-1",
    roundedClass: "rounded-tl-2xl ",
  },
  {
    id: 5,
    src: "/src/assets/images/gallery/gallery-5.jpg",
    className: "col-span-1 row-span-1",
    roundedClass: "rounded-tr-2xl ",
  },
  {
    id: 6,
    src: "/src/assets/images/gallery/gallery-6.jpg",
    className: "col-span-1 row-span-1",
    roundedClass: "rounded-tl-2xl ",
  },
  {
    id: 7,
    src: "/src/assets/images/gallery/gallery-7.jpg",
    className: "col-span-2 row-span-1",
    roundedClass: "rounded-tl-2xl ",
  },
  {
    id: 8,
    src: "/src/assets/images/gallery/gallery-8.jpg",
    className: "col-span-4 row-span-2",
    roundedClass: "rounded-2xl ",
  },
  {
    id: 9,
    src: "/src/assets/images/gallery/gallery-9.jpg",
    className: "col-span-1 row-span-1",
    roundedClass: "rounded-tr-2xl ",
  },
  {
    id: 10,
    src: "/src/assets/images/gallery/gallery-10.jpg",
    className: "col-span-1 row-span-1",
    roundedClass: "rounded-tl-2xl ",
  },
  {
    id: 11,
    src: "/src/assets/images/gallery/gallery-5.jpg",
    className: "col-span-2 row-span-1",
    roundedClass: "rounded-tl-2xl ",
  },
];

const GalleryShowcase = () => {
  return (
    <section className="bg-white px-5 py-12 sm:px-6 md:py-16 lg:px-5 lg:py-10">
      <Container>
        {/* Heading */}
        <div className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
          <h2 className="font-vogun text-2xl font-bold text-[#292929] sm:text-3xl md:text-4xl">
            Wasting time is just a failure
          </h2>

          <p className="mx-auto mt-3 max-w-xl font-inter text-[10px] leading-relaxed text-gray-500 sm:text-xs">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. We believe
            in delivering quality products and excellence.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="mx-auto grid w-full max-w-7xl grid-cols-6 auto-rows-[100px] gap-3 sm:auto-rows-[130px] sm:gap-4 md:auto-rows-[155px] lg:auto-rows-[160px]">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className={`group overflow-hidden ${image.roundedClass} ${image.className}`}
            >
              <img
                src={image.src}
                alt={`KR Industries gallery ${image.id}`}
                className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-8 flex justify-center md:mt-10">
          <Button className="px-10 py-3">View All</Button>
        </div>
      </Container>
    </section>
  );
};

export default GalleryShowcase;
