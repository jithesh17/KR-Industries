import MainLayout from "../components/layout/MainLayout";
import FAQSection from "../components/shared/FAQSection";
import ImportCountries from "../components/shared/ImportCountries";
import TradingProducts from "../components/trading/TradingProducts";
import TradingBanner from "../components/trading/TradingBanner";
const Trading = () => {
  return (
    <MainLayout>
      {/* Trading sections will go here */}
      <TradingBanner/>
      <TradingProducts/>
      <FAQSection/>
      <ImportCountries/>
    </MainLayout>
  );
};

export default Trading;