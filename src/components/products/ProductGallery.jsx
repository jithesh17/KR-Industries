import Container from "../common/Container";
import { Truck } from "lucide-react";
import image1 from "../../assets/images/products/image1.jpg";
import image2 from "../../assets/images/products/image2.jpg";
import image3 from "../../assets/images/products/image3.jpg";
import image4 from "../../assets/images/products/image4.jpg";
import image5 from "../../assets/images/products/image5.jpg";
import image6 from "../../assets/images/products/image6.jpg";

const galleryImages = [image1, image2, image3, image4, image5, image6 ];

const ProductGallery = () => {
  return (
    <section>
      <Container>
        <div className="text-center">
          <h2 className="mx-auto max-w-xl font-archivo text-2xl font-bold leading-tight text-[#252A35]  sm:text-3xl lg:text-5xl">
            Where Fashion Meets Everyday Function
          </h2>

          <div className="ml-[65%] mt-5 flex h-12 w-12 items-center justify-center rounded-full border border-gray-400 text-gray-500">
            <Truck size={20} strokeWidth={1} />
          </div>
        </div>

        <div className="relative mx-auto mt-10 h-[220px] w-full max-w-5xl sm:h-[280px] lg:h-[340px] ">
          {galleryImages.map((image, index) => {
            const positions = [
              "left-[0%] top-[25%] w-[19%] h-[70%] -rotate-3 z-10",
              "left-[15%] top-[5%] w-[20%] h-[70%] -rotate-2 z-20",
              "left-[26%] top-[15%] w-[19%] h-[70%] rotate-2 z-30",
              "left-[39%] top-[5%] w-[20%] h-[70%] -rotate-2 z-20",
              "left-[53%] top-[12%] w-[20%] h-[70%] rotate-3 z-30",
              "left-[70%] top-[0%] w-[20%] h-[70%] -rotate-3 z-20",
            ];

            return (
              <div
                key={index}
                className={`absolute ${positions[index]} overflow-hidden`}
              >
                <img
                  src={image}
                  alt={`Wooden product ${index + 1}`}
                  className="h-full w-full object-cover border-3 border-white "
                />
              </div>
            );
          })}
          
        </div>
        <div className="mx-auto mb-7 max-w-2xl text-center">
          <p className="mt-3 font-inter text-xs leading-5 text-gray-500 sm:text-sm">
            We provide high-quality wooden packaging solutions designed to meet
            your business needs with reliabilty and care
          </p>
        </div>
        
      </Container>
    </section>
  );
};

export default ProductGallery;
