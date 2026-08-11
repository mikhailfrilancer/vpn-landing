import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import { About, Network, Help, Footer } from './components/Sections';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800 antialiased">
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Pricing />
        <Network />
        <Testimonials />
        <Help />
      </main>
      <Footer />
    </div>
  );
}