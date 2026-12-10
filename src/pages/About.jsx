
import MainLayout from "../components/layout/MainLayout";
import AboutHero from "../components/about/AboutHero";
import AboutCompany from "../components/about/AboutCompany";
import AboutFounder from "../components/about/AboutFounder";
import AboutQuality from "../components/about/AboutQuality";
import FAQSection from "../components/shared/FAQSection";
import ImportCountries from "../components/shared/ImportCountries";
import StatsSection from "../components/home/StatsSection";
const About = () => {
  return (
    <MainLayout>
      <AboutHero />
      <AboutCompany/>
      <AboutFounder/>
      <StatsSection/>
      <AboutQuality/>
      <FAQSection/>
      <ImportCountries/>
    </MainLayout>
  );
};

export default About;
