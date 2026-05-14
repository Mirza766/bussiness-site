import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';
import { AnimatePresence } from 'framer-motion';

const RootLayout = () => {
  return (
    <div className="bg-background text-white min-h-screen flex flex-col selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Outlet />
        </AnimatePresence>
      </main>
      <ChatWidget />
      <Footer />
    </div>
  );
};


export default RootLayout;
