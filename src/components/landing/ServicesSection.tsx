// src/components/landing/ServicesSection.tsx
import { useEffect, useRef } from "react";
import { Stethoscope, Syringe, Scissors, Activity, Image, AlertCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Set initial state explicitly to ensure visibility
            if (cardsRef.current) {
                gsap.set(cardsRef.current.children, { opacity: 1, y: 0 });
            }

            if (cardsRef.current) {
                gsap.from(cardsRef.current.children, {
                    scrollTrigger: {
                        trigger: cardsRef.current,
                        start: "top 80%",
                        toggleActions: "play none none reset",
                    },
                    opacity: 0,
                    y: 60,
                    stagger: 0.15,
                    duration: 0.8,
                    ease: "power3.out",
                });
            }
        }, cardsRef);

        return () => {
            ctx.revert();
            // Ensure elements are visible on cleanup
            if (cardsRef.current) {
                gsap.set(cardsRef.current.children, { clearProps: "all" });
            }
        };
    }, []);

    const services = [
        {
            icon: Stethoscope,
            title: "Consultas Generales",
            description: "Revisiones completas y diagnósticos precisos para tu mascota",
            color: "from-primary/20 to-primary/5",
        },
        {
            icon: Syringe,
            title: "Vacunación",
            description: "Programas completos de vacunación y medicina preventiva",
            color: "from-accent/20 to-accent/5",
        },
        {
            icon: Scissors,
            title: "Cirugía",
            description: "Procedimientos quirúrgicos con tecnología de última generación",
            color: "from-secondary/20 to-secondary/5",
        },
        {
            icon: Activity,
            title: "Estética Canina",
            description: "Baños, cortes y cuidado profesional del pelaje",
            color: "from-primary/20 to-primary/5",
        },
        {
            icon: Image,
            title: "Radiografías",
            description: "Diagnóstico por imagen con equipos digitales avanzados",
            color: "from-accent/20 to-accent/5",
        },
        {
            icon: AlertCircle,
            title: "Urgencias",
            description: "Atención inmediata 24/7 para emergencias veterinarias",
            color: "from-secondary/20 to-secondary/5",
        },
    ];

    return (
        <section id="servicios" className="py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                        Servicios{" "}
                        <span className="text-gradient-premium">Especializados</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Ofrecemos una amplia gama de servicios veterinarios diseñados para
                        mantener a tu mascota saludable y feliz
                    </p>
                </div>

                <div
                    ref={cardsRef}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative bg-card rounded-2xl p-8 shadow-elegant hover:shadow-premium transition-all duration-500 border border-border overflow-hidden"
                        >
                            {/* Background gradient */}
                            <div
                                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                            />

                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                                    <service.icon className="w-7 h-7 text-primary" />
                                </div>

                                <h3 className="text-xl font-bold mb-3 text-foreground">
                                    {service.title}
                                </h3>
                                <p className="text-muted-foreground">{service.description}</p>

                                <div className="mt-6 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    Más información &rarr;
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
