import tradingImage from "../../assets/images/trading/image3.jpg";


const TradingBanner = () => {
  return (
    <section
      className="relative flex min-h-[250px] md:min-h-[300px] lg:min-h-[350px] items-center justify-center bg-cover bg-center bg-no-repeat px-5 py-12"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)),
          url(${tradingImage})
        `,
      }}
    >
      <div className="relative z-10 mx-auto max-w-2xl text-center text-white">
        <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
          Lorem Ipsum Lorem
          <br className="hidden sm:block" />
          Ipsum
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm">
          We'll create high-quality linkable content and build at least
          40 high-authority link to each asset. Bring the way for you
          to grow your website & improve skills.
        </p>
      </div>
    </section>
  );
};

export default TradingBanner;
