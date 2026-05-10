import { BookingFlow } from "@/components/BookingFlow";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <div className="site-shell min-h-screen overflow-hidden bg-[#050505] text-[#f4eee6]">
      <Header />
      <main>
        <Hero />
        <Services />
        <BookingFlow />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
