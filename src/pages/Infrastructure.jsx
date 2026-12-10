
import MainLayout from "../components/layout/MainLayout";
import FacilityOverview from "../components/infrastructure/FacilityOverview";
import ImportCountries from "../components/shared/ImportCountries";
import FAQSection from "../components/shared/FAQSection";
import InfrastructureCTA from "../components/infrastructure/InfrastructureCTA";
const Infrastructure = () => {
  return (
    <MainLayout>
        <InfrastructureCTA/>
        <FacilityOverview/>
        <FAQSection/>
        <ImportCountries/> 
    </MainLayout>
  );
};

export default Infrastructure;
