import { CartProvider } from './store/cart';
import MagneticCursor from './components/MagneticCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureStrip from './components/FeatureStrip';
import Catalog from './components/Catalog';
import ExplodedView from './components/ExplodedView';
import WatchCustomizer from './components/WatchCustomizer';
import BrandStory from './components/BrandStory';
import Subscription from './components/Subscription';
import Reviews from './components/Reviews';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

export default function App() {
  return (
    <CartProvider>
      <MagneticCursor />
      <Navbar />
      <main>
        <Hero />
        <FeatureStrip />
        <Catalog />
        <section id="anatomy">
          <ExplodedView />
        </section>
        <WatchCustomizer />
        <BrandStory />
        <Subscription />
        <Reviews />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
