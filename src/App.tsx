import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import Maintenance from './components/Maintenance/Maintenance';
import FAQ from './components/FAQ/FAQ';
import FinalCTA from './components/FinalCTA/FinalCTA';
import Footer from './components/Footer/Footer';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';
import { SERVICE_GROUPS } from './data/content';

function App() {
  return (
    <>
      <a href="#tecnicas" className="skip-link">
        Ir para as técnicas
      </a>
      <Header />
      <main>
        <Hero />
        <Services
          id="tecnicas"
          title={
            <>
              Técnicas para <em>cada estilo de olhar</em>
            </>
          }
          description="Do clássico ao mais intenso — cada técnica é escolhida para valorizar a sua beleza natural."
          groups={SERVICE_GROUPS}
        />
        <Maintenance />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
