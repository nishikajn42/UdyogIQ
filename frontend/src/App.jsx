import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import HowItWorks from './components/HowItWorks';
import FeaturesSection from './components/FeaturesSection';
import ComparisonSection from './components/ComparisonSection';
import Footer from './components/Footer';
import FactoryLoginModal from './components/FactoryLoginModal';

function LandingPage() {
  const { isDark } = useApp();

  return (
    <div
      className={`min-h-screen w-full overflow-x-clip transition-colors duration-300 ${
        isDark ? 'bg-[#050814] text-slate-50' : 'bg-[#F8FAFC] text-slate-900'
      }`}
    >
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <FeaturesSection />
        <ComparisonSection />
      </main>
      <Footer />
      <FactoryLoginModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <LandingPage />
    </AppProvider>
  );
}
