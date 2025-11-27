// src/components/landing/CTASection.tsx
import { useEffect, useRef } from "react";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Set initial state
            if (sectionRef.current) {
                gsap.set(sectionRef.current, { opacity: 1, scale: 1 });
            }

            gsap.from(sectionRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reset",
                },
                opacity: 0,
                scale: 0.95,
                duration: 1,
                ease: "power3.out",
            });

            if (buttonRef.current) {
                // Resolver el valor de --accent antes de pasarlo a GSAP
                const computedStyle = getComputedStyle(buttonRef.current);
                const accentValue = computedStyle.getPropertyValue('--accent').trim();

                gsap.to(buttonRef.current, {
                    boxShadow: `0 0 40px hsl(${accentValue} / 0.5)`,
                    duration: 1.5,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            }
        }, sectionRef);

        return () => {
            ctx.revert();
            // Ensure section is visible on cleanup
            if (sectionRef.current) {
                gsap.set(sectionRef.current, { clearProps: "all" });
            }
        };
    }, []);

    return (
        <section
            id="contacto"
            ref={sectionRef}
            className="py-24 relative overflow-hidden"
        >
            {/* Background with blur */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1600&q=80')",
                }}
            >
                <div className="absolute inset-0 bg-foreground/80 backdrop-blur-md" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-background">
                        Agenda hoy, dale a tu mascota la{" "}
                        <span className="text-accent">atención que merece</span>
                    </h2>

                    <p className="text-lg md:text-xl text-background/80 mb-10">
                        Nuestro equipo está listo para cuidar a tu mejor amigo.
                        Disponibles 24/7 para ti.
                    </p>

                    <Button
                        ref={buttonRef}
                        size="lg"
                        className="bg-accent hover:bg-accent/90 text-accent-foreground h-16 px-12 text-xl font-bold rounded-2xl shadow-premium hover-scale"
                    >
                        <Phone className="w-6 h-6 mr-3" />
                        Agendar por WhatsApp
                    </Button>

                    <div className="mt-12 flex flex-col sm:flex-row gap-8 justify-center text-background/90">
                        <div>
                            <p className="text-2xl font-bold text-background">+57 311 567 8190</p>
                            <p className="text-sm">Llámanos ahora</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-background">24/7</p>
                            <p className="text-sm">Atención continua</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-background">Av. Principal 123</p>
                            <p className="text-sm">Visítanos</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;