// src/components/landing/AboutSection.tsx
import { useEffect, useRef } from "react";
import { Award, Clock, Shield } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Set initial state explicitly
            if (imageRef.current) {
                gsap.set(imageRef.current, { opacity: 1, x: 0 });
            }

            if (cardsRef.current) {
                gsap.set(cardsRef.current.children, { opacity: 1, y: 0 });
            }

            // Image reveal animation
            gsap.from(imageRef.current, {
                scrollTrigger: {
                    trigger: imageRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reset",
                },
                opacity: 0,
                x: -100,
                duration: 1,
                ease: "power3.out",
            });

            // Cards stagger animation
            if (cardsRef.current) {
                gsap.from(cardsRef.current.children, {
                    scrollTrigger: {
                        trigger: cardsRef.current,
                        start: "top 80%",
                        toggleActions: "play none none reset",
                    },
                    opacity: 0,
                    y: 50,
                    stagger: 0.2,
                    duration: 0.8,
                    ease: "power3.out",
                });
            }
        }, sectionRef);

        return () => {
            ctx.revert();
            // Ensure elements are visible on cleanup
            if (imageRef.current) {
                gsap.set(imageRef.current, { clearProps: "all" });
            }
            if (cardsRef.current) {
                gsap.set(cardsRef.current.children, { clearProps: "all" });
            }
        };
    }, []);

    const features = [
        {
            icon: Award,
            title: "+10 años de experiencia",
            description: "Cuidando a miles de mascotas con amor profesional",
        },
        {
            icon: Clock,
            title: "Atención 24/7",
            description: "Siempre disponibles para emergencias",
        },
        {
            icon: Shield,
            title: "Equipos certificados",
            description: "Tecnología de última generación",
        },
    ];

    return (
        <section
            id="especialistas"
            ref={sectionRef}
            className="py-24 bg-muted/30"
        >
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    <div ref={imageRef} className="relative">
                        <div className="rounded-3xl overflow-hidden shadow-premium">
                            <img
                                src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80"
                                alt="Equipo veterinario"
                                className="w-full h-[500px] object-cover"
                            />
                        </div>
                        <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-accent opacity-20 blur-2xl" />
                        <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-primary opacity-20 blur-3xl" />
                    </div>

                    {/* Content */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                                Profesionales con{" "}
                                <span className="text-gradient-premium">vocación</span>
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Nuestro equipo está formado por veterinarios altamente capacitados,
                                apasionados por el bienestar animal. Cada miembro de nuestro equipo
                                aporta años de experiencia y dedicación para garantizar que tu mascota
                                reciba el mejor cuidado posible.
                            </p>
                        </div>

                        <div ref={cardsRef} className="space-y-4">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="bg-card rounded-2xl p-6 shadow-elegant hover:shadow-premium transition-smooth border border-border hover-scale"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <feature.icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2 text-foreground">
                                                {feature.title}
                                            </h3>
                                            <p className="text-muted-foreground">{feature.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;