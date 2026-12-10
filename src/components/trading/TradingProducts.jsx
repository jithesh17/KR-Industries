import { Truck, ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import tradingImage1 from "../../assets/images/trading/image1.png";
import tradingImage2 from "../../assets/images/trading/image2.png";
import { useNavigate } from "react-router-dom";

const tradingProducts = [
  
  {
    title: "Pine, Spruce Wood",
    badge: "LOREM IPSUM",
    description:
      "Pine & Spruce Wood is widely used in packaging industry, high-value carpentry items such as furniture, window frames, panelling, floors, wooden houses and roofing.",
    image: tradingImage1,
    points: [
      "We directly import Pine and Spruce from European Countries, which is known for its KD and HT Value.",
      "Regular Cut sizes are imported which is used for packaging purpose and interiors, furnishing uses, etc.",
      "Regular Cut sizes are imported which is used for packaging purpose and interiors, furnishing uses, etc.",
    ],
  },
  {
    title: "Red Wood Pine Lumbers",
    badge: "LOREM IPSUM",
    description:
      "Pine & Spruce Wood is widely used in packaging industry, high-value carpentry items such as furniture, window frames, panelling, floors, wooden houses and roofing.",
    image: tradingImage2,
    points: [
      "We directly import quality timber from reliable sources.",
      "Regular Cut sizes are imported for packaging purposes and interiors.",
      "Suitable for packaging, furnishing and various industrial applications.",
    ],
  },
];

const TradingProducts = () => {
   const navigate = useNavigate();
  return (
    <section className="bg-white py-6 sm:py-8 lg:py-10">
      <Container>
        <div className="space-y-12 lg:space-y-16">
          {tradingProducts.map((product, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-x-10 lg:gap-y-7"
            >
              {/* Product Heading */}
              <div>
                <h2 className="max-w-sm font-archivo text-2xl font-bold leading-tight text-[#252A35] sm:text-3xl lg:text-4xl">
                  {product.title}
                </h2>
              </div>

              {/* Badge and Description */}
              <div>
                <span className="inline-block rounded-full bg-[#946603] px-3 py-1 font-archivo text-[9px] font-semibold text-white">
                  {product.badge}
                </span>

                <p className="mt-3 font-inter text-xs leading-5 text-gray-500 sm:text-sm">
                  {product.description}
                </p>
              </div>

              {/* Bullet Points and Quote */}
              <div className="flex flex-col justify-between gap-5">
                <ul className="list-disc space-y-4 pl-5 font-inter text-xs leading-5 text-gray-500 sm:text-sm">
                  {product.points.map((point, pointIndex) => (
                    <li key={pointIndex}>{point}</li>
                  ))}
                </ul>

                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    onClick={() => navigate("/contact")}
                  >
                    Get a Quote
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#946603] text-white">
                      <ArrowUpRight size={18} />
                    </span>
                  </Button>

                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 text-gray-500">
                    <Truck size={19} strokeWidth={1} />
                  </div>
                </div>
              </div>

              {/* Product Image */}
              <div className="group h-[220px] overflow-hidden rounded-2xl sm:h-[280px] lg:h-[320px]">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-10 flex justify-center">
          <Button variant="primary" className="px-8 py-4">
            View All
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default TradingProducts;
