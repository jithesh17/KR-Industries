
import Container from "../common/Container";
import qualityImage from "../../assets/images/aboutus/image8.jpg";

const AboutQuality = () => {
  return (
    <section className="bg-white py-6 sm:py-8 lg:py-10">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">

          {/* Left - Image */}
          <div>
            <img
              src={qualityImage}
              alt="KR Industries craftsmanship"
              className="h-[230px] w-[450px] rounded-2xl object-cover sm:h-[300px] lg:h-[350px]"
            />
          </div>

          {/* Right - Content */}
          <div className="flex flex-col gap-3">

            {/* Small Label */}
            <p className="font-inter text-xs text-gray-400 sm:text-sm">
              Quality Wood Manufacturing
            </p>

            {/* Heading */}
            <h2 className="font-archivo text-2xl font-bold leading-tight text-[#252A35] sm:text-3xl lg:text-4xl">
              KR Industries
            </h2>

            {/* Paragraph 1 */}
            <p className="font-inter text-xs leading-6 text-gray-600 sm:text-sm sm:leading-7">
              Founded with the aim to provide the best quality of packing
              items such as pallets, crates, boxes and plywood boxes.
            </p>

            {/* Paragraph 2 */}
            <p className="font-inter text-xs leading-6 text-gray-600 sm:text-sm sm:leading-7">
              To be one of the direct importers in Pine, Spruce and Plywood,
              including Birch Plywood, OSB, Poplar Core, E1 Glue and Wall
              Panels.
            </p>

            {/* Paragraph 3 */}
            <p className="font-inter text-xs leading-6 text-gray-600 sm:text-sm sm:leading-7">
              We have mastered the challenges of financial and logistical
              requirements of the business by sheer hard work and dedication
              towards the patrons who have supported us and always endeavoured
              to bring optimum value for our clients.
            </p>

          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutQuality;
