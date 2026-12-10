import Container from "../common/Container";
import Button from "../common/Button";
import { useNavigate } from "react-router-dom";
import heroMain from "../../assets/images/home/hero-main.jpg";
import heroVideo from "../../assets/images/home/hero-video.png";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="w-full bg-white py-8 sm:py-10 lg:py-12">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.8fr_0.9fr] lg:gap-10">
          {/* Left Side - Hero Content */}
          <div className="relative isolate flex min-h-[400px] items-center overflow-hidden rounded-[24px] sm:min-h-[440px] lg:min-h-[390px]">
            {/* Background Image */}
            <img
              src={heroMain}
              alt="Wooden packaging crates"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />

            {/* White Fade Overlay */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white via-white/95 to-white/20" />

            {/* Hero Text Content */}
            <div className="w-full max-w-[650px] px-5 py-10 sm:px-8 lg:px-10">
              <p className="mb-4 font-inter text-xs text-gray-400 sm:text-sm">
                kr industries
              </p>

              <h1 className="mb-5 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-[#202B3B] sm:text-4xl lg:text-[34px] xl:text-[38px]">
                Best quality of wooden items to fill the thirst in packing
                industries
              </h1>

              <p className="mb-6 max-w-[550px] font-inter text-sm leading-relaxed text-gray-500">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>

              {/* Hero Buttons */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <Button variant="primary" onClick={() => navigate("/products")}>
                  OUR PRODUCT <span aria-hidden="true">→</span>
                </Button>

                <Button variant="outline" onClick={() => navigate("/gallery")}>
                  EXPLORE MORE <span aria-hidden="true">→</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Right Side - Video Preview */}
          <div className="flex w-full justify-center lg:justify-end">
            <div className="group relative aspect-square w-full max-w-[300px] overflow-hidden rounded-[24px] sm:max-w-[340px] lg:max-w-[280px] xl:max-w-[300px]">
              <img
                src={heroVideo}
                alt="KR Industries wooden packaging products"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Play Button */}
              <button
                type="button"
                aria-label="Play company video"
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white shadow-lg transition-transform duration-300 hover:scale-110"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 5.5C8 4.7 8.9 4.2 9.6 4.7L19 11.2C19.7 11.7 19.7 12.7 19 13.2L9.6 19.7C8.9 20.2 8 19.7 8 18.9V5.5Z"
                    fill="#BDBDBD"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
