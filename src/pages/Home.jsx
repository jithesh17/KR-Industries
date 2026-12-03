
import MainLayout from "../components/layout/MainLayout";
import HeroSection from "../components/home/HeroSection";
import ImportCountries from "../components/shared/ImportCountries";
import TestimonialsSection from "../components/home/TestimonialsSection";
import FAQSection from "../components/shared/FAQSection";
import ProductsSection from "../components/home/ProductsSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import AboutCompanySection from "../components/home/AboutCompanySection";
import StatsSection from "../components/home/StatsSection";
import LearnMoreSection from "../components/home/LearnMoreSection";
import OurWorkSection from "../components/home/OurWorkSection";
import WelcomeSection from "../components/home/WelcomeSection";
const Home = () => {
  return (
    <MainLayout>
      <HeroSection />
      <StatsSection />
      <WelcomeSection/>
      <LearnMoreSection />
      <AboutCompanySection />
      <OurWorkSection/>
      <WhyChooseUs />
      <ProductsSection/>
      <FAQSection />
      <TestimonialsSection/>
      <ImportCountries/>
    </MainLayout>
  );
};

export default Home;
