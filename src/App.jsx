import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import LocationInfo from '../components/LocationInfo';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

export default function App() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <Navbar />
      <Hero />
      <LocationInfo />
      <FAQ />
      <Footer />
    </main>
  );
}
