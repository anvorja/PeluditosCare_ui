// src/components/shared/Sidebar.tsx
import { X, Home, Stethoscope, Users, MessageCircle, Phone, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar.tsx";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      onClose();
    }
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-80 bg-card shadow-premium z-50 transform transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 h-full overflow-y-auto">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-foreground hover:text-primary transition-smooth"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="flex flex-col items-center mb-8">
            <Avatar className="w-24 h-24 mb-4 border-4 border-primary/20">
              <AvatarImage src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80" />
              <AvatarFallback>DR</AvatarFallback>
            </Avatar>
            <h3 className="text-xl font-bold text-foreground">Dr. María Rodríguez</h3>
            <p className="text-muted-foreground text-sm text-center mt-2">
              +12 años cuidando lo que amas
            </p>
          </div>

          <nav className="space-y-3 mb-8">
            <button
              onClick={() => scrollToSection("inicio")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-muted transition-smooth text-left"
            >
              <Home className="w-5 h-5 text-primary" />
              <span className="font-medium">Inicio</span>
            </button>
            <button
              onClick={() => scrollToSection("servicios")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-muted transition-smooth text-left"
            >
              <Stethoscope className="w-5 h-5 text-primary" />
              <span className="font-medium">Servicios</span>
            </button>
            <button
              onClick={() => scrollToSection("especialistas")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-muted transition-smooth text-left"
            >
              <Users className="w-5 h-5 text-primary" />
              <span className="font-medium">Especialistas</span>
            </button>
            <button
              onClick={() => scrollToSection("testimonios")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-muted transition-smooth text-left"
            >
              <MessageCircle className="w-5 h-5 text-primary" />
              <span className="font-medium">Testimonios</span>
            </button>
          </nav>

          <div className="space-y-4 bg-muted rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-accent mt-1" />
              <div>
                <p className="text-sm font-semibold">WhatsApp</p>
                <p className="text-sm text-muted-foreground">+1 234 567 890</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-accent mt-1" />
              <div>
                <p className="text-sm font-semibold">Horarios</p>
                <p className="text-sm text-muted-foreground">Lun-Sáb: 8am-8pm</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-accent mt-1" />
              <div>
                <p className="text-sm font-semibold">Dirección</p>
                <p className="text-sm text-muted-foreground">Av. Principal 123</p>
              </div>
            </div>
          </div>

          <Button className="w-full mt-6 bg-accent hover:bg-accent/90 text-accent-foreground shadow-elegant h-12 text-base font-semibold rounded-2xl">
            Atención 24h
          </Button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
