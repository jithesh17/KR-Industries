
import Container from "../common/Container";
import { Phone, Mail } from "lucide-react";
import workshopImage from "../../assets/images/products/workshop.jpg";

const ProductContact = () => {
  return (
    <section className="bg-white py-6 sm:py-8 lg:py-10">
      <Container>
        <div className="grid grid-cols-1 overflow-hidden bg-[#F8F6F0] md:grid-cols-2 rounded-xl">

          {/* Left - Workshop Image */}
          <div className="h-[220px] overflow-hidden sm:h-[280px] md:h-[300px]">
            <img
              src={workshopImage}
              alt="Woodworking professional"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right - Contact Details */}
          <div className="flex flex-col justify-center px-6 py-8 sm:px-10 lg:px-16">

            <h2 className="font-archivo text-2xl font-bold text-[#111111] sm:text-3xl lg:text-4xl">
              How Can We Help?
            </h2>

            <p className="mt-2 font-inter text-xs text-gray-500 sm:text-sm">
              If you need any help, please feel free to contact us.
            </p>

            {/* Phone */}
            <a
              href="tel:+919841666998"
              className="mt-6 flex items-center gap-3 font-archivo text-sm font-semibold text-[#946603] transition-colors hover:text-[#765000] sm:text-base"
            >
              <Phone size={20} />
              +91 9841666998
            </a>

            {/* Email */}
            <a
              href="mailto:krindustries@yahoo.co.in"
              className="mt-3 flex items-center gap-3 font-archivo text-sm font-semibold text-[#946603] transition-colors hover:text-[#765000] sm:text-base"
            >
              <Mail size={20} />
              krindustries@yahoo.co.in
            </a>

          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProductContact;
