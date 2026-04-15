import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AboutServices } from "./components/AboutServices";
import { Reviews } from "./components/Reviews";
import { FooterContact } from "./components/FooterContact";

function App() {
  return (
    <TooltipProvider>
      <div className="min-h-[100dvh] w-full bg-black text-white selection:bg-gold selection:text-black">
        <Navbar />
        <main>
          <Hero />
          <AboutServices />
          <Reviews />
        </main>
        <FooterContact />
      </div>
    </TooltipProvider>
  );
}

export default App;
