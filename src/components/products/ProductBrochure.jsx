
import Container from "../common/Container";
import noticeImage from "../../assets/images/products/notice.png";

const ProductBrochure = () => {
  return (
    <section className="bg-white py-6 sm:py-8 lg:py-10">
      <Container>
        <div className="relative grid min-h-[220px] grid-cols-1 overflow-hidden rounded-2xl shadow-md md:min-h-[260px] md:grid-cols-[1fr_1.5fr]">

          {/* Gold Background */}
          <div className="absolute inset-0 bg-[#946603]" />

          {/* Left Image Area */}
          <div className="relative z-10 flex min-h-[240px] items-center justify-center overflow-visible bg-[#F5F5F5] md:min-h-[300px] md:bg-transparent">

            {/* White curved shape */}
            <svg
              className="absolute inset-0 hidden h-full w-full md:block"
              viewBox="0 0 500 300"
              preserveAspectRatio="none"
            >
              <path
                d="M0 0 H300 C390 70 390 220 300 300 H0 Z"
                fill="#F5F5F5"
              />
            </svg>

            {/* Brochure Image */}
            <img
              src={noticeImage}
              alt="KR Industries brochure"
              className="relative z-10 h-[220px] w-[110%] object-contain sm:h-[260px] md:h-[290px] md:w-[110%] lg:h-[320px]"
            />
          </div>

          {/* Right Content */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 py-8 text-center md:items-start md:pl-8 md:text-left lg:pl-12">

            <h2 className="font-archivo text-2xl font-bold text-white sm:text-3xl lg:text-5xl">
              Download our brochure
            </h2>

            <p className="mt-3 max-w-lg font-inter text-xs leading-6 text-white/90 sm:text-sm">
              At vestibulum pharetra leo nullam quis nibh pellentesque
              vestibulum. In massa, eu sed nunc massa ridiculus lacus
              quis purus commodo.
            </p>

            <button
              type="button"
              className="mt-6 rounded-full bg-black px-8 py-3 font-archivo text-xs font-semibold text-white transition-all duration-300 hover:bg-white hover:text-black cursor-pointer"
            >
              DOWNLOAD NOW
            </button>

          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProductBrochure;
