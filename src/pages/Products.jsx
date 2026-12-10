import MainLayout from "../components/layout/MainLayout";
import FAQSection from "../components/shared/FAQSection";
import ProductContact from "../components/products/ProductContact";
import ImportCountries from "../components/shared/ImportCountries";
import ProductBrochure from "../components/products/ProductBrochure";
import ProductShowcase from "../components/products/ProductShowcase";
import ProductGallery from "../components/products/ProductGallery";

const Products = () => {
  return (
    <MainLayout>
      <ProductGallery/>
      <ProductShowcase/>
      <ProductBrochure/>
      <FAQSection/>
      <ProductContact/>
      <ImportCountries/>
    </MainLayout>
  );
};

export default Products;