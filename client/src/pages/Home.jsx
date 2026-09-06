
import Navbar from "../components/Navbar";
import OfferwallPartners from "../components/OfferwallPartners";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Stats from "../components/Stats";
import Footer from "../components/Footer";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import Faq from "../components/Faq";


export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

    <Navbar />
    <Hero />

    {/* =====================================
        FEATURES SECTION
    ====================================== */}

    <Features />


  

    <OfferwallPartners />



    <HowItWorks />    
  
    <Testimonials />

    <Faq/>

    {/* =====================================
    STATISTICS SECTION
    ====================================== */}

    <Stats />

    {/* =====================================
    footer secttion
    ====================================== */}

    <Footer/>


    </div>
  );
}