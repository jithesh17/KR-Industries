import Container from "../common/Container";
import wood1 from "../../assets/images/products/wood1.jpg";
import wood2 from "../../assets/images/products/wood2.jpg";
import wood3 from "../../assets/images/products/wood3.jpg";
import wood4 from "../../assets/images/products/wood4.jpg";
import wood5 from "../../assets/images/products/wood5.jpg";
import wood6 from "../../assets/images/products/wood6.jpg";

const products = [
  { image: wood1, title: "Wooden Boxes" },
  { image: wood2, title: "Wooden Boxes" },
  { image: wood3, title: "Wooden Boxes" },
  { image: wood4, title: "Wooden Boxes" },
  { image: wood5, title: "Wooden Boxes" },
  { image: wood6, title: "Wooden Boxes" },
];

const ProductShowcase = () => {
  return (
    <section className="bg-white py-6 sm:py-8 lg:py-10">
      <Container>
        <div className="mx-auto mb-7 max-w-2xl text-center">
          <h2 className="font-archivo text-2xl font-bold leading-tight text-[#252A35] sm:text-3xl lg:text-5xl">
            More Than Just Wooden Boxes - A Commitment to You
          </h2>

          <p className="mt-3 font-inter text-xs leading-5 text-gray-500 sm:text-sm">
            We provide high-quality wooden packaging solutions designed to meet
            your business needs with reliabilty and care
          </p>
        </div>

        {/*product grid */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <div
              key={index}
              className=" group relative h-[220px] overflow-hidden rounded-2xl sm:h-[240px] lg:h-[260px]"
            >
              {/*product image*/}

              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-cover transition-transform duration-500 ease-in-out hover:scale-110 cursor-pointer"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#6B4300]/90 via-[#946603]/10 to-transparent" />
              <div className="absolute bottom-0 left-0 z-10 p-5">
                <h3 className="font-archivo text-lg font-semibold text-white sm:text-xl">
                  {product.title}
                </h3>
                <p className="mt-3 font-inter text-xs leading-5 text-gray-300 sm:text-sm">
                  We provide high-quality wooden packaging solutions designed to
                  meet your business needs with reliability and care.
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ProductShowcase;
