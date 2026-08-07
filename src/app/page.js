import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import ContactSection from '@/components/ContactSection';
import About from '@/components/About';
import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroBanner />
        <ContactSection />
        <About />
        <ProductGrid />
      </main>
      <Footer />
    </>
  );
}
