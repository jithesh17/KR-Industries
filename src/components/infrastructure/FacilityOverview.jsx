import Container from "../common/Container";
import image1 from "../../assets/images/infrastructure/image1.png";
import image2 from "../../assets/images/infrastructure/image2.png";
import image3 from "../../assets/images/infrastructure/image3.png";

const facilityImages = [
  {
    id: 1,
    src: image1,
    className: "col-span-2 row-span-2 sm:col-span-2 sm:row-span-2 md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    src: image2,
    className: "col-span-2 row-span-1 sm:col-span-2 sm:row-span-1 md:col-span-2 md:row-span-1",
  },
  {
    id: 3,
    src: image3,
    className: "col-span-1 row-span-1 sm:col-span-2 md:col-span-1",
  },
  {
    id: 4,
    src: image3,
    className: "col-span-1 row-span-1 sm:col-span-2  md:col-span-1",
  },
];

const FacilityOverview = () => {
  return (
    <section className="px-5 py-12 sm:px-8 md:py-16">
      <Container>
        {/*Heading and Description */}
        <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:items-start">
          {/*Left Heading */}
          <h1 className="font-vogun text-3xl font-bold leading-tight text-[#946603] sm:text-4xl lg:text-5xl">
            Welcome to the <br />
            infrastructure page
          </h1>

          {/*Right Description */}

          <p className="font-inter text-sm leading-relaxed text-gray-500 md:pt-4">
            We'll create high-quality linkable content and build at least 40
            high-authority link to each asset. Bring the way for you to grow
            your website & improve skills. We'll create high-quality linkable
            content and build at least 40 high-authority link to each asset.
            Bring the way for you to grow your website & improve skills.
          </p>
        </div>

        {/*Image Collage */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4  md:grid-cols-4 md-auto-rows-[100px] lg:auto-rows-[230px]">
            {facilityImages.map((image)=>(
                <div
                key={image.id}
                className={`min-h-0 overflow-hidden rounded-2xl ${image.className}`}
                >
                    <img
                    src={image.src}
                    alt={`KR industries facility ${image.id}`}
                    className="h-full w-full object-cover"
                    />
                    
                    
                 </div>

            ))}
        </div>
      </Container>
    </section>
  );
};

export default FacilityOverview;
