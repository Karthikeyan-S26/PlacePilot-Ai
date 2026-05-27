import Navbar from '../components/landing/Navbar';
import Hero from '../components/landing/Hero';
import Companies from '../components/landing/Companies';
import Features from '../components/landing/Features';
import HowItWorks from '../components/landing/HowItWorks';
import Stats from '../components/landing/Stats';
import Testimonials from '../components/landing/Testimonials';
import CTA from '../components/landing/CTA';
import Footer from '../components/landing/Footer';

export const metadata = {
  title: 'PlacePilot AI - AI-Powered Placement Prep Platform',
  description: 'Instantly generate company-specific roadmaps for TCS, Zoho, Infosys, and Amazon. Master DSA, DBMS, and behavioral mock tests with proctored AI guidance.',
};

export default function Home() {
  return (
    <div className="relative bg-background text-white min-h-screen overflow-hidden selection:bg-primary selection:text-white">
      {/* Dynamic ambient orb behind navbar/hero */}
      <div className="absolute top-[-100px] left-[50%] -translate-x-[50%] w-[80rem] h-[30rem] bg-gradient-to-b from-primary/10 via-secondary/5 to-transparent rounded-full blur-[100px] pointer-events-none z-0" />

      {/* 1. Header Navigation Bar */}
      <Navbar />

      {/* Main content wrap */}
      <main className="relative z-10">
        {/* 2. Hero banner segment */}
        <Hero />

        {/* 3. Infinite logo carousel */}
        <Companies />

        {/* 4. Core Features catalogue grid */}
        <Features />

        {/* 5. Process flow timeline track */}
        <HowItWorks />

        {/* 6. Cumulative dashboard metric counters */}
        <Stats />

        {/* 7. Alum student success logs */}
        <Testimonials />

        {/* 8. Bottom signup triggers */}
        <CTA />
      </main>

      {/* 9. Site Footer links & social metrics */}
      <Footer />
    </div>
  );
}
