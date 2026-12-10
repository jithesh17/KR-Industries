import MainLayout from "../components/layout/MainLayout";
import ContactHero from "../components/contact/ContactHero"
import ContactDetails from "../components/contact/ContactDetails";
import ContactLocation from "../components/contact/ContactLocation";
const Contact = () => {
  return (
    <MainLayout>
      {/* Contact sections will go here */}
      <ContactHero/>
      <ContactDetails/>
      <ContactLocation/>
    </MainLayout>
  );
};

export default Contact;