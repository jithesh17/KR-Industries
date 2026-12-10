import woodImage from "../../assets/images/infrastructure/wood.jpg";
import Button from "../common/Button";

const InfrastructureCTA = () => {
  return (
    <section className="px-5 py-8 sm:px-8">
      <div
        className="relative flex min-h-[320px]  items-center justify-center overflow-hidden rounded-3xl bg-cover bg-center sm:min-h-[360px] lg:min-h-[380px]"
        style={{ backgroundImage: `url(${woodImage})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/*content */}

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-5 text-center">
          <h2 className="font-inter text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor
          </h2>

          <p className="mt-4 max-w-xl font-inter text-xs leading-relaxed text-white/90 sm:text-sm">
            We'll create high-quality linkable content and build at least 40
            high-authority link to each asset. Bring the way for you to grow
            your website & improve skills.
          </p>
          
        </div>
      </div>
    </section>
  );
};

export default InfrastructureCTA;
