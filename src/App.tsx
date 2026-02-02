import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/custom/Layout';
import SmoothScroll from './components/custom/SmoothScroll';
import PageTransition from './components/custom/PageTransition';
import SectionDivider from './components/custom/SectionDivider';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ProgramsSection from './sections/ProgramsSection';
import PartnersSection from './sections/PartnersSection';
import LyfeSection from './sections/LyfeSection';
import LyfeInnovation from './pages/LyfeInnovation';
import Primi from './pages/Primi';
import JourneesInspiration from './pages/JourneesInspiration';
import JourneesIncubation from './pages/JourneesIncubation';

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
      <PartnersSection />
      <SectionDivider />
      <LyfeSection />
    </PageTransition>
  </Layout>
);

function App() {
  return (
    <Router>
      <SmoothScroll />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/lyfe-innovation" element={<LyfeInnovation />} />
        <Route path="/primi" element={<Primi />} />
        <Route path="/journees-inspiration" element={<JourneesInspiration />} />
        <Route path="/journees-incubation" element={<JourneesIncubation />} />
      </Routes>
    </Router>
  );
}

export default App;
