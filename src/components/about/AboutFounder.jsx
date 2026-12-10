import Container from "../common/Container";
import ownerImage from "../../assets/images/aboutus/owner.png";

const AboutFounder = () => {
  return (
    <section className="bg-[#F8F8F8] py-8 sm:py-10 lg:py-12">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          {/* Left - Owner Image */}
          <div>
            <img
              src={ownerImage}
              alt="Founder of KR Industries"
              className="h-[220px] w-full object-cover sm:mx-auto sm:h-[300px] sm:w-[85%] lg:h-[280px] lg:w-full"
            />
          </div>

          {/* Right - Owner Details */}
          <div className="flex flex-col gap-3">
            {/* Owner Name */}
            <p className="font-archivo text-xl font-semibold text-[#946603] sm:text-2xl lg:text-3xl">
              Mr. BalaSubramaniam
            </p>

            {/* Main Heading */}
            <h2 className="font-archivo text-2xl font-bold leading-tight text-[#252A35] sm:text-3xl lg:text-4xl">
              A Legacy of Excellence in{" "}
              <span className="text-[#946603]">Wood Manufacturing</span>
            </h2>

            {/* Description */}
            <p className="font-inter text-xs leading-6 text-gray-600 sm:text-sm sm:leading-7">
              With decades of experience in the wood industry, our founder has
              played a significant role in building KR Industries into a trusted
              name. His vision, dedication and commitment to quality continue to
              guide our company.
            </p>

            <p className="font-inter text-xs leading-6 text-gray-600 sm:text-sm sm:leading-7">
              Through skilled craftsmanship, continuous improvement and a
              customer-focused approach, we strive to deliver quality wooden
              products and maintain the values on which our company was built.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutFounder;
