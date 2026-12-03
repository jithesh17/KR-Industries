
import Container from "../common/Container";

const Footer = () => {

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Service", href: "/services" },
    { name: "Contact Us", href: "/contact" },
  ];

  const products = [
    "Wooden Boxes",
    "Wooden Crates",
    "Wooden Pallets",
    "Plywood Boxes",
    "Wooden Collar",
    "Plywood Pallets",
  ];

  const trading = [
    "Pine & Spruce Wood",
    "Red Wood Pine Lumbers",
    "Swedish Pine Spruce",
    "Pine Wood Wall Panel",
    "E1 Glue Plywood",
    "Birchply",
    "OSB (Oriented Strand Board)",
    "Rubber Wood Finger Joint",
    "Pine Finger Joint",
  ];

  return (
    <footer className="w-full bg-[#946603] text-white">

      <Container>

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1.15fr_1.1fr] lg:gap-6 lg:py-14">

          {/* Company Information */}
          <div className="flex flex-col gap-4">

            {/* Company Logo */}
            <a href="/" className="font-vogun text-2xl text-white">
              KR Industries
            </a>

            {/* Email */}
            <a
              href="mailto:krindustries@yahoo.co.in"
              className="flex items-start gap-3 font-inter text-xs text-white/80 hover:text-white"
            >
              <span>✉</span>
              <span>krindustries@yahoo.co.in</span>
            </a>

            {/* Phone */}
            <a
              href="tel:9841666998"
              className="flex items-start gap-3 font-inter text-xs text-white/80 hover:text-white"
            >
              <span>☎</span>
              <span>9841666998 / 9841230130</span>
            </a>

            {/* Address */}
            <div className="font-inter text-xs leading-6 text-white/80">
              <p className="font-semibold text-white">
                KR Industries
              </p>
              <p>
                #310, M.T.H. Road, Villivakkam,
                Chennai - 600049.
              </p>
            </div>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 font-archivo text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="flex items-center gap-2 font-inter text-xs text-white/80 transition-colors hover:text-white"
                  >
                    <span>▶</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-5 font-archivo text-lg font-semibold">
              Products
            </h3>

            <ul className="flex flex-col gap-3">
              {products.map((product) => (
                <li key={product}>
                  <a
                    href="/products"
                    className="flex items-center gap-2 font-inter text-xs text-white/80 transition-colors hover:text-white"
                  >
                    <span>▶</span>
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Trading */}
          <div>
            <h3 className="mb-5 font-archivo text-lg font-semibold">
              Trading
            </h3>

            <ul className="flex flex-col gap-3">
              {trading.map((item) => (
                <li key={item}>
                  <a
                    href="/trading"
                    className="flex items-start gap-2 font-inter text-xs leading-5 text-white/80 transition-colors hover:text-white"
                  >
                    <span className="mt-1">▶</span>
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="mb-5 font-archivo text-lg font-semibold">
              Follow Us
            </h3>

            <p className="mb-5 font-inter text-xs leading-6 text-white/80">
              Lorem ipsum dolor sit amet,
              consectetur adipiscing elit.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-4">

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-lg transition-transform hover:-translate-y-1"
              >
                f
              </a>

              <a
                href="https://www.twitter.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="text-lg transition-transform hover:-translate-y-1"
              >
                ♥
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-lg transition-transform hover:-translate-y-1"
              >
                ◎
              </a>

              <a
                href="https://www.pinterest.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
                className="text-lg transition-transform hover:-translate-y-1"
              >
                P
              </a>

            </div>
          </div>

        </div>

        {/* Copyright Section */}
        <div className="border-t border-white/20 py-5 text-center">
          <p className="font-inter text-[10px] text-white/80">
            All Rights Reserved KR Industries © 2025
          </p>
        </div>

      </Container>

    </footer>
  );
};

export default Footer;
