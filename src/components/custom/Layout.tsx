import type { ReactNode } from 'react';
import Header from './Header';
import Footer from '../../sections/Footer';
import ParallaxBackground from './ParallaxBackground';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen relative">
      <ParallaxBackground />
      <Header />
      <main className="flex-grow bg-background relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;