import Container from "../common/Container";
import product1 from "../../assets/images/home/product1.png";
import product2 from "../../assets/images/home/product2.png";
import product3 from "../../assets/images/home/product3.png";
import product4 from "../../assets/images/home/product4.png";
import { CircleArrowLeft, CircleArrowRight } from "lucide-react";
const ProductsSection = () => {
  const products = [
  { id: 1, name: "Wooden Boxes", image: product1 },
  { id: 2, name: "Wooden Crates", image: product2 },
  { id: 3, name: "Wooden Pallets", image: product3 },
  { id: 4, name: "Wooden Collar", image: product4 },
];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="relative flex items-center justify-center">
  <h2 className="font-inter text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
    Our Products
  </h2>

  <div className="absolute right-0 flex items-center gap-3">
    <button
      className="text-gray-400 transition-colors hover:text-[#946603] cursor-pointer"
      aria-label="Previous products"
    >
      <CircleArrowLeft size={27} strokeWidth={1.5} />
    </button>

    <button
      className="text-gray-400 transition-colors hover:text-[#946603] cursor-pointer"
      aria-label="Next products"
    >
      <CircleArrowRight size={27} strokeWidth={1.5} />
    </button>
  </div>
</div>
   <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 cursor-pointer">
  {products.map((item) => (
    <div key={item.id} className="group">
      <div className="overflow-hidden rounded-xl">
        <img
          src={item.image}
          alt={item.name}
          className="h-[230px] w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-[270px] lg:h-[320px]"
        />
      </div>

      <h3 className="mt-4 text-center font-inter text-base font-medium text-gray-800">
        {item.name}
      </h3>
    </div>
  ))}
</div>
         
      </Container>
    </section>
  );
};

export default ProductsSection;