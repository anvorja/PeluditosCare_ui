// src/components/shared/Header.tsx
import { useState, useEffect } from "react";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-card/80 backdrop-blur-xl shadow-elegant py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <span className="text-xl">🐾</span>
          </div>
          <span className="text-xl font-bold text-foreground">VetCare</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("inicio")}
            className="text-foreground hover:text-primary transition-smooth font-medium"
          >
            Inicio
          </button>
          <button
            onClick={() => scrollToSection("servicios")}
            className="text-foreground hover:text-primary transition-smooth font-medium"
          >
            Servicios
          </button>
          <button
            onClick={() => scrollToSection("especialistas")}
            className="text-foreground hover:text-primary transition-smooth font-medium"
          >
            Especialistas
          </button>
          <button
            onClick={() => scrollToSection("testimonios")}
            className="text-foreground hover:text-primary transition-smooth font-medium"
          >
            Testimonios
          </button>
          <button
            onClick={() => scrollToSection("contacto")}
            className="text-foreground hover:text-primary transition-smooth font-medium"
          >
            Contacto
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <Button
            variant="default"
            className="hidden md:flex bg-accent hover:bg-accent/90 text-accent-foreground shadow-elegant"
          >
            <Phone className="w-4 h-4 mr-2" />
            Agendar Cita
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onMenuClick}
          >
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
