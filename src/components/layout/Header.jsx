
import { useState } from "react";
import Container from "../common/Container";
import Button from "../common/Button";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Navigation links
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Trading", href: "/trading" },
    { name: "Gallery", href: "/gallery" },
    {
      name: "Infrastructure & Facility",
      href: "/infrastructure",
    },
  ];

  return (
    <header className="w-full bg-white">
      <Container>

        {/* Main Header */}
        <nav className="grid min-h-[85px] grid-cols-[1fr_auto_1fr] items-center">

          {/* 1. Company Logo */}
          <a
            href="/"
            className="justify-self-start font-vogun text-2xl text-[#946603]"
          >
            KR INDUSTRIES
          </a>

          {/* 2. Desktop Navigation */}
          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`whitespace-nowrap font-archivo text-xs font-medium transition-colors hover:text-[#946603] ${
                  link.name === "Home"
                    ? "text-[#946603]"
                    : "text-gray-600"
                }`}
              >
                {link.name.toUpperCase()}
              </a>
            ))}
          </div>

          {/* 3. Desktop Contact Button */}
          <div className="hidden justify-self-end lg:block">
            <Button variant="primary">
              CONTACT US
            </Button>
          </div>

          {/* 4. Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="col-start-3 row-start-1 justify-self-end cursor-pointer text-2xl text-[#946603] lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </nav>

        {/* 5. Mobile Navigation */}
        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-gray-100 py-6 lg:hidden">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-archivo text-sm font-medium text-gray-700 transition-colors hover:text-[#946603]"
              >
                {link.name}
              </a>
            ))}

            <Button
              variant="primary"
              className="w-full"
              onClick={() => setMenuOpen(false)}
            >
              CONTACT US
            </Button>

          </div>
        )}

      </Container>
    </header>
  );
};

export default Header;
