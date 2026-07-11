import Hero from '../components/Hero';
import About from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';
import SignatureDishes from '../components/SignatureDishes';
import QROrdering from '../components/QROrdering';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <WhyChooseUs />
      <SignatureDishes />
      <QROrdering />
      <Gallery />
      <Testimonials />
      <Contact />
    </main>
  );
}
