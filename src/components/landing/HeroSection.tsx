// src/components/landing/HeroSection.tsx
import { useEffect, useRef } from "react";
import { Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import gsap from "gsap";

const HeroSection = () => {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const buttonsRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const floatingRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Set initial state to ensure visibility
            gsap.set([titleRef.current, subtitleRef.current, buttonsRef.current, imageRef.current], {
                opacity: 1,
                y: 0,
                scale: 1
            });

            gsap.from(titleRef.current, {
                opacity: 0,
                y: 50,
                duration: 1,
                ease: "power3.out",
            });

            gsap.from(subtitleRef.current, {
                opacity: 0,
                y: 30,
                duration: 1,
                delay: 0.2,
                ease: "power3.out",
            });

            gsap.from(buttonsRef.current, {
                opacity: 0,
                y: 30,
                duration: 1,
                delay: 0.4,
                ease: "power3.out",
            });

            gsap.from(imageRef.current, {
                opacity: 0,
                scale: 0.9,
                duration: 1.2,
                delay: 0.3,
                ease: "power3.out",
            });

            // Floating animation
            gsap.to(imageRef.current, {
                y: -15,
                duration: 2.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            // Floating shapes
            if (floatingRef.current) {
                const shapes = floatingRef.current.children;
                Array.from(shapes).forEach((shape, i) => {
                    gsap.to(shape, {
                        y: -20 - i * 5,
                        x: Math.sin(i) * 10,
                        duration: 2 + i * 0.5,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                        delay: i * 0.2,
                    });
                });
            }
        });

        return () => {
            ctx.revert();
            // Ensure elements are visible on cleanup
            gsap.set([titleRef.current, subtitleRef.current, buttonsRef.current, imageRef.current], {
                clearProps: "all"
            });
        };
    }, []);

    return (
        <section
            id="inicio"
            className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-to-br from-hero-start to-hero-end"
        >
            {/* Floating shapes */}
            <div ref={floatingRef} className="absolute inset-0 pointer-events-none opacity-30">
                <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute bottom-40 right-20 w-40 h-40 rounded-full bg-accent/20 blur-3xl" />
                <div className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-secondary/20 blur-2xl" />
            </div>

            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="space-y-8">
                        <h1
                            ref={titleRef}
                            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground"
                        >
                            Cuidamos a quienes te{" "}
                            <span className="text-gradient-premium">aman sin palabras</span>
                        </h1>

                        <p
                            ref={subtitleRef}
                            className="text-lg md:text-xl text-muted-foreground max-w-xl"
                        >
                            Clínica veterinaria especializada en medicina preventiva, urgencias y
                            bienestar. Tu mascota merece el mejor cuidado.
                        </p>

                        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4">
                            <Button
                                size="lg"
                                className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-premium h-14 px-8 text-lg font-semibold rounded-2xl hover-scale"
                            >
                                <Calendar className="w-5 h-5 mr-2" />
                                Agendar Cita
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground h-14 px-8 text-lg font-semibold rounded-2xl hover-scale"
                            >
                                <Phone className="w-5 h-5 mr-2" />
                                Hablar por WhatsApp
                            </Button>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-8 pt-4">
                            <div>
                                <p className="text-3xl font-bold text-primary">1200+</p>
                                <p className="text-sm text-muted-foreground">Mascotas atendidas</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-accent">98%</p>
                                <p className="text-sm text-muted-foreground">Satisfacción</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-secondary">5+</p>
                                <p className="text-sm text-muted-foreground">Especialistas</p>
                            </div>
                        </div>
                    </div>

                    {/* Image */}
                    <div ref={imageRef} className="relative">
                        <div className="relative rounded-3xl overflow-hidden shadow-premium">
                            <img
                                src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=80"
                                alt="Veterinaria con mascota"
                                className="w-full h-auto object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                        </div>

                        {/* Floating badge */}
                        <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl shadow-premium p-4 backdrop-blur-sm border border-border">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                                    <span className="text-2xl">{'\u2B50'}</span>
                                </div>
                                <div>
                                    <p className="font-bold text-foreground">Atención 24/7</p>
                                    <p className="text-sm text-muted-foreground">Siempre disponibles</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;