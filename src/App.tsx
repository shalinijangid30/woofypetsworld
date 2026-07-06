import Header from './components/Header';
import DesktopHero from './components/DesktopHero';
import TabletHero from './components/TabletHero';
import MobileHero from './components/MobileHero';
import Shop from './components/Shop';
import Delivery from './components/Delivery';
import Brands from './components/Brands';
import Blog from './components/Blog';
import { StoreProvider } from './context/StoreContext';

function App() {
  return (
    <StoreProvider>
      <div className="flex flex-col bg-background">
        <Header />
        <section id="home" className="h-[calc(100vh-88px)] min-h-[560px] flex flex-col overflow-hidden">
          <DesktopHero />
          <TabletHero />
          <MobileHero />
        </section>
        <Shop />
        <Delivery />
        <Brands />
        <Blog />
      </div>
    </StoreProvider>
  );
}

export default App;
