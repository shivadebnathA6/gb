import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import DownloadApp from '@/components/DownloadApp';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 dark:bg-stone-900 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <DownloadApp />
      <Footer />
    </main>
  );
}
