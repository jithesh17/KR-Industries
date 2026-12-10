import Container from "../common/Container";

const ContactHero = () =>{
    return(
        <section className="bg-white py-4 sm:py-6 lg:py-8">
            <Container>
            <div className="mx-auto px-5 sm:px-8 lg:px-14">
                <div className="relative flex h-[250px] items-center justify-center overflow-hidden rounded-2xl bg-gray-800 sm:h-[300px] lg:h-[350px]">
                    {/* Background Image */}

                    <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage:"url('/src/assets/images/contactus/image1.jpg')"
                    }}
                    />
                     {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-black/65"/>

                     {/*Content */}
                    <div className="relative z-10 mx-auto max-w-2xl px-4 text-center">

                        <h1 className="font-archivo text-2xl font-bold text-white sm:text-3xl lg:text-5xl">
                            Let's talk about your{""}
                            <span className="text-[#946603]"> project.</span>
                        </h1>

                        <p className="mx-auto mt-5 max-w-lg font-inter text-[10px] leading-relaxed text-white sm:text-xs">
                            we'll create high-quality linkable content and build atleast 40 high-authority
                            links to each asset . Bring the way for you to grow
                            your websiteand improve your skills
                        </p>


                    </div>


                </div>

            </div>
            </Container>

        </section>
    )
}








export default ContactHero;