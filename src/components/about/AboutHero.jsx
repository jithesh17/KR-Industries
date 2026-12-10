import Container from "../common/Container";
const AboutHero = () => {
  return (
    <section className="bg-white px-5 py-8 text-center sm:py-10 lg:py-12">
      <Container>
      <h1 className="font-archivo text-3xl font-bold text-[#252A35] sm:text-4xl lg:text-[42px]">
        About Us
      </h1>

      <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-gray-500 sm:text-sm">
       We are No.1 wood makers and exporters in all over india with a export rate of 100 metric tones per month,
       and we are in this field over 67 years we have most experienced carpenters in this country
      </p>
      </Container>
    </section>
  );
};

export default AboutHero;
