
import { motion } from "framer-motion";
import image1 from "../../assets/images/aboutus/image1.jpg";
import image2 from "../../assets/images/aboutus/image2.jpg";
import image3 from "../../assets/images/aboutus/image3.jpg";
import image4 from "../../assets/images/aboutus/image4.jpg";
import image5 from "../../assets/images/aboutus/image5.jpg";
import image6 from "../../assets/images/aboutus/image6.jpg";
import image7 from "../../assets/images/aboutus/image7.jpg";


const AboutCompany = () => {
  const columnVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="bg-white py-4 sm:py-6 lg:py-8">
      <div className="grid grid-cols-1 items-center lg:grid-cols-[1fr_1fr]">

        {/* Left - Company Content */}
        <div className="mx-auto w-full max-w-[600px] px-5 sm:px-8 lg:pl-10 xl:pl-16 lg:pr-10">
          <h2 className="font-archivo text-3xl font-bold text-[#252A35] sm:text-5xl">
            About <br /> K.R INDUSTRIES
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-600">
            K.R.Industries is known for the best manufacturing industries in
            Chennai.K.R.Industries was started in the year 1980, with a great
            intention to provide Best Quality of Wooden items to fill the thirst
            in Packing Industries.
          </p>
        </div>

        {/* Right - Image Collage */}
        <motion.div
          className="h-[380px] overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          <div className="grid grid-cols-5 gap-2 cursor-pointer">

            {/* Column 1 - Image 1 */}
            <motion.div
              className="h-[380px] overflow-hidden"
              variants={columnVariants}
            >
              <img
                src={image1}
                alt="KR Industries workshop"
                className="h-full w-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
              />
            </motion.div>

            {/* Column 2 - Images 2 and 3 */}
            <motion.div
              className="flex h-[380px] flex-col gap-2 overflow-hidden"
              variants={columnVariants}
            >
              <div className="min-h-0 flex-1 overflow-hidden">
                <img
                  src={image2}
                  alt="Woodworking"
                  className="h-full w-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
                />
              </div>

              <div className="min-h-0 flex-1 overflow-hidden">
                <img
                  src={image3}
                  alt="Wood processing"
                  className="h-full w-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
                />
              </div>
            </motion.div>

            {/* Column 3 - Image 4 */}
            <motion.div
              className="h-[380px] overflow-hidden"
              variants={columnVariants}
            >
              <img
                src={image4}
                alt="Wood manufacturing"
                className="h-full w-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
              />
            </motion.div>

            {/* Column 4 - Images 5 and 6 */}
            <motion.div
              className="flex h-[380px] flex-col gap-2 overflow-hidden"
              variants={columnVariants}
            >
              <div className="min-h-0 flex-1 overflow-hidden">
                <img
                  src={image5}
                  alt="Wood cutting process"
                  className="h-full w-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
                />
              </div>

              <div className="min-h-0 flex-1 overflow-hidden">
                <img
                  src={image6}
                  alt="Carpentry work"
                  className="h-full w-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
                />
              </div>
            </motion.div>

            {/* Column 5 - Image 7 */}
            <motion.div
              className="h-[380px] overflow-hidden"
              variants={columnVariants}
            >
              <img
                src={image7}
                alt="Woodworking at KR Industries"
                className="h-full w-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
              />
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutCompany;
