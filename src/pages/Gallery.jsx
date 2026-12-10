import GalleryShowcase from "../components/gallery/GalleryShowcase";
import MainLayout from "../components/layout/MainLayout";
import ImportCountries from "../components/shared/ImportCountries";
import ExhibitionCarousel from "../components/gallery/ExhibitionCarousel.";
const Gallery = () => {
  return (
    <>
    <MainLayout>
      <GalleryShowcase />
      <ExhibitionCarousel/>
      <ImportCountries/>
    </MainLayout>
    </>
  );
};

export default Gallery;