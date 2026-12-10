import Container from "../common/Container";
import { useState } from "react";
const ContactDetails = () => {
  const [formData, setFormdata] = useState({
    name: "",
    mobile: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatusMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to submit enquiry");
      }

      setStatusMessage("Your enquiry has been submitted successfully!");

      setFormData({
        name: "",
        mobile: "",
        email: "",
        message: "",
      });
    } catch (error) {
      setStatusMessage(
        error.message || "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white py-6 sm:py-8 lg:py-10">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
          {/*Left- Contact Form */}
          <div>
            <h2 className="font-archivo text-3xl font-bold text-black/65 sm:text-4xl">
              Contact us
            </h2>

            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
              {/*Name and Mobile Number */}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block font-inter text-md text-gray-600 font-bold">
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                    className="w-full rounded-md bg-[#F8F8F8] px-3 py-3 text-sm outline-none focus:ring-1 focus:ring-[#946603]"
                  />
                </div>
                <div>
                  <label className="mb-2 block font-inter text-md text-gray-600 font-bold">
                    Mobile
                  </label>
                  <input
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    type="tel"
                    required
                    placeholder="+91"
                    className="w-full rounded-md bg-[#F8F8F8] px-3 py-3 text-sm outline-none focus:ring-1 focus:ring-[#946603]"
                  />
                </div>
              </div>

              {/*Email */}
              <div>
                <label className="mb-2 block font-inter text-md text-gray-600 font-bold">
                  Email
                </label>

                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  required
                  placeholder="Email address"
                  className="w-full rounded-md bg-[#F8F8F8] px-3 py-3 text-sm outline-none focus:ring-1 focus:ring-[#946603]"
                />
              </div>

              {/*Message */}
              <div className="mt-3">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                  placeholder="Enter a notes"
                  className="w-full resize-none rounded-md bg-[#F8F8F8] px-3 py-3 text-sm outline-none focus:ring-1 focus:ring-[#946603]"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-fit rounded-full bg-[#946603] px-8 py-3 font-archivo text-xs font-semibold text-white transition-colors hover:bg-[#765000]"
              >
                SEND A REQUEST
              </button>
            </form>
          </div>

          {/*Right- Contact Information */}
          <div className=" flex flex-col gap-7 pt-2 lg:pt-12">
            {/*office address */}
            <div className="mt-8 ">
              <h3 className="font-archivo text-sm font-semibold text-[#946603] ">
                Office Address
              </h3>
              <p className="mt-1 font-inter text-xs leading-5 text-gray-500">
                #31, M.T.H. Road, Villivakkam, Chennai - 600049.
              </p>
            </div>

            {/*Factory Address */}
            <div>
              <h3 className="font-archivo text-sm font-semibold text-[#946603]">
                Factory Address
              </h3>
              <p className="mt-1 font-inter text-xs leading-5 text-gray-500">
                #29, Kosappur Village, Madhavaram, Chennai - 600049.
              </p>
            </div>

            {/* Email */}
            <div>
              <h3 className="font-archivo text-sm font-semibold text-[#946603]">
                Email
              </h3>
              <p className="mt-1 font-inter text-xs text-gray-500">
                krindustries@yahoo.co.in
              </p>
            </div>

            {/* Phone */}
            <div>
              <h3 className="font-archivo text-sm font-semibold text-[#946603]">
                Phone
              </h3>
              <p className="mt-1 font-inter text-xs text-gray-500">
                9841666998 / 9841230130
              </p>
            </div>

            {/* Partner */}
            <div>
              <h3 className="font-archivo text-sm font-semibold text-[#946603]">
                Partner : Shri B Ravi Balasubramaniam
              </h3>
              <p className="mt-1 font-inter text-xs text-gray-500">
                +91 98412 75724
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactDetails;
