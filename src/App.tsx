import { ContactForm } from "./components/ContactForm";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { PricingCards } from "./components/PricingCards";
import { Statistics } from "./components/Statistics";
import { TabsComponents } from "./components/TabsComponents";
import { TeamTable } from "./components/TeamTable";
import { Testimonials } from "./components/Testimonials";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-700">
      <Navbar />
      <main>
        <Hero />
        <Statistics />
        <Features />
        <TabsComponents />
        <PricingCards />
        <Testimonials />
        <ContactForm />
        <TeamTable />
      </main>
      <Footer />
    </div>
  );
}
