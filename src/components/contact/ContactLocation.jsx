
import Container from "../common/Container";

const ContactLocation = () => {
  return (
    <section className="bg-white py-6 sm:py-8 lg:py-10">
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-archivo text-2xl font-bold leading-tight text-[#252A35] sm:text-3xl lg:text-4xl">
            Find Us at Our{" "}
            <span className="text-[#946603]">Location</span>
          </h2>

          <p className="mt-3 font-inter text-xs leading-5 text-gray-500 sm:text-sm">
            Visit KR Industries and explore our quality wooden products.
            We look forward to connecting with you.
          </p>
        </div>

        {/* Google Map */}
        <div className="mt-6 h-[250px] overflow-hidden rounded-xl sm:h-[350px] lg:h-[420px]">
          <iframe
            title="KR Industries Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.1272323482717!2d76.94827287452026!3d11.029079654483802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85992e66af6a9%3A0x91c94fe383f1695c!2sBNR%20Cogniitec!5e0!3m2!1sen!2sin!4v1796370819173!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Container>
    </section>
  );
};

export default ContactLocation;
