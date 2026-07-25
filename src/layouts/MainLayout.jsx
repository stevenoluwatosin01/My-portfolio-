import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import ScrollProgressBar from '../components/ScrollProgressBar/ScrollProgressBar';
import BackToTop from '../components/BackToTop/BackToTop';
import SocialIcons from '../components/SocialIcons/SocialIcons';
import PageTransition from '../components/PageTransition/PageTransition';

export default function MainLayout() {
  const location = useLocation();

  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <SocialIcons variant="floating" />
      <main>
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
