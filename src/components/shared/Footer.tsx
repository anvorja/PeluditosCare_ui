// src/components/shared/Footer.tsx
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-xl">🐾</span>
              </div>
              <span className="text-xl font-bold text-foreground">VetCare</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Clínica veterinaria especializada en el cuidado integral de tu mascota.
              Profesionalismo, amor y dedicación en cada consulta.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                +1 234 567 890
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                info@vetcare.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                Av. Principal 123
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Horarios</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Lunes - Viernes: 8:00 AM - 8:00 PM</li>
              <li>Sábados: 9:00 AM - 6:00 PM</li>
              <li>Domingos: 10:00 AM - 4:00 PM</li>
              <li className="text-accent font-semibold">Urgencias 24/7</li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Enlaces rápidos</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#inicio" className="hover:text-primary transition-smooth">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-primary transition-smooth">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#especialistas" className="hover:text-primary transition-smooth">
                  Especialistas
                </a>
              </li>
              <li>
                <a href="#testimonios" className="hover:text-primary transition-smooth">
                  Testimonios
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 VetCare. Todos los derechos reservados.
            </p>

            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
