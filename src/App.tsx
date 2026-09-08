import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/custom/Layout';
import SmoothScroll from './components/custom/SmoothScroll';
import PageTransition from './components/custom/PageTransition';
import SectionDivider from './components/custom/SectionDivider';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ProgramsSection from './sections/ProgramsSection';
import PrimiSection from './sections/PrimiSection';
import PartnersSection from './sections/PartnersSection';
import LyfeSection from './sections/LyfeSection';
import TestimonialsSection from './sections/TestimonialsSection';
import AgendaSection from './sections/AgendaSection';
import FAQSection from './sections/FAQSection';
import LyfeInnovation from './pages/LyfeInnovation';
import Primi from './pages/Primi';
import JourneesInspiration from './pages/JourneesInspiration';
import JourneesIncubation from './pages/JourneesIncubation';
import About from './pages/About';
import NotFound from './pages/NotFound';

// Home page component
const HomePage = () => (
  <Layout>
    <PageTransition>
      <HeroSection />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <ProgramsSection />
      <SectionDivider />
      <PrimiSection />
      <SectionDivider />
      <PartnersSection />
      <SectionDivider />
      <LyfeSection />
      <SectionDivider />
      <TestimonialsSection />
      <SectionDivider />
      <AgendaSection />
      <SectionDivider />
      <FAQSection />
    </PageTransition>
  </Layout>
);

function App() {
  return (
    <Router>
      <SmoothScroll />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/a-propos" element={<About />} />
        <Route path="/lyfe-innovation" element={<LyfeInnovation />} />
        <Route path="/primi" element={<Primi />} />
        <Route path="/journees-inspiration" element={<JourneesInspiration />} />
        <Route path="/journees-incubation" element={<JourneesIncubation />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
