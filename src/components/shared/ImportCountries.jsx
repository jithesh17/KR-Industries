
import Container from "../common/Container";

import ukraine from "../../assets/images/countries/ukraine.png";
import russia from "../../assets/images/countries/russia.png";
import latvia from "../../assets/images/countries/latvia.png";
import lithuania from "../../assets/images/countries/lithuania.png";
import china from "../../assets/images/countries/china.png";
import { ArrowLeftCircle, ArrowRightCircle } from "lucide-react";
import { useState } from "react";

const ImportCountries = () => {

  const countries = [
    { name: "UKRAINE", image: ukraine },
    { name: "RUSSIA", image: russia },
    { name: "LATVIA", image: latvia },
    { name: "LITHUANIA", image: lithuania },
    { name: "CHINA", image: china },
  ];

  const [startIndex, setStartIndex] = useState(0);

  const visibleCountries = countries.slice(
    startIndex,
    startIndex + 5
  );

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">

      <Container>

        {/* Heading and Navigation */}
        <div className="relative mb-12 flex items-center justify-center">

          <h2 className="max-w-[500px] text-center font-inter text-2xl font-bold leading-tight text-[#202B3B] sm:text-3xl lg:text-4xl">
            We Import from Different Countries
          </h2>

          {/* Navigation Buttons */}
<div className="absolute right-0 top-0 hidden items-center gap-3 sm:flex">

  <button
    type="button"
    aria-label="Previous countries"
    onClick={() => setStartIndex(0)}
    className="cursor-pointer text-gray-400 transition-colors hover:text-[#946603]"
  >
    <ArrowLeftCircle size={34} strokeWidth={1.8} />
  </button>

  <button
    type="button"
    aria-label="Next countries"
    onClick={() => setStartIndex(0)}
    className="cursor-pointer text-gray-500 transition-colors hover:text-[#946603]"
  >
    <ArrowRightCircle size={34} strokeWidth={1.8} />
  </button>

</div>
        </div>

        {/* Country Flags */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-10 lg:gap-12">

          {visibleCountries.map((country) => (

            <div
              key={country.name}
              className="flex w-[180px] flex-col items-center gap-4"
            >

              <img
                src={country.image}
                alt={`${country.name} flag`}
                className="h-[110px] w-[110px] rounded-full object-cover sm:h-[130px] sm:w-[130px] lg:h-[150px] lg:w-[150px]"
              />

              <p className="font-inter text-[11px] font-normal text-gray-500">
                {country.name}
              </p>

            </div>

          ))}

        </div>

      </Container>

    </section>
  );
};

export default ImportCountries;
