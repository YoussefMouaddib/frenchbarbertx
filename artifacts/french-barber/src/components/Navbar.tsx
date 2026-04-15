import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About & Services", href: "#about" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-nav py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="font-display text-xl tracking-wider text-white">
          FRENCH <span className="text-gold">BARBER</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-sans text-sm uppercase tracking-widest text-white/80 hover:text-gold transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <Button asChild variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black font-sans uppercase tracking-widest text-xs rounded-none">
            <a href="tel:+15129057235">Book Now</a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-nav absolute top-full left-0 right-0 p-6 flex flex-col space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-sans text-sm uppercase tracking-widest text-white/80 hover:text-gold transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <Button asChild variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black font-sans uppercase tracking-widest text-xs rounded-none w-full">
            <a href="tel:+15129057235">Book Now</a>
          </Button>
        </div>
      )}
    </nav>
  );
}
