
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import AboutSection from '@/components/About';
import BusinessNature from '@/components/BusinessNature';
import GallerySection from '@/components/GallerySection';
import Testimonials from '@/components/Testimonials';
import ContactCTA from '@/components/ContactCTA';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen page-transition">
      <Header />
      <Hero />
      <FeaturedProducts />
      <AboutSection />
      <BusinessNature />
      <GallerySection />
      <Testimonials />
      <ContactCTA />
      <Footer />
    </div>
  );
};

export default Index;
