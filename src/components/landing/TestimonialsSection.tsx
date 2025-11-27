// src/components/landing/TestimonialsSection.tsx
import { useEffect, useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar.tsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TestimonialsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const cardRef = useRef<HTMLDivElement>(null);

    const testimonials = [
        {
            name: "María González",
            pet: "Luna (Golden Retriever)",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
            rating: 5,
            text: "El mejor cuidado que Luna ha recibido. El equipo es profesional, cálido y siempre disponible. Gracias por cuidar de mi mejor amiga.",
        },
        {
            name: "Carlos Ramírez",
            pet: "Max (Pastor Alemán)",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
            rating: 5,
            text: "Atención excepcional en una emergencia. El Dr. y su equipo salvaron a Max. Eternamente agradecido por su dedicación.",
        },
        {
            name: "Ana Martínez",
            pet: "Michi (Gato Persa)",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
            rating: 5,
            text: "Instalaciones impecables y trato amoroso. Michi siempre sale feliz de sus consultas. Recomiendo 100% esta clínica.",
        },
    ];

    useEffect(() => {
        if (cardRef.current) {
            // Set initial state
            gsap.set(cardRef.current, { opacity: 1, scale: 1 });

            gsap.fromTo(
                cardRef.current,
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
            );
        }

        return () => {
            if (cardRef.current) {
                gsap.set(cardRef.current, { clearProps: "all" });
            }
        };
    }, [currentIndex]);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const current = testimonials[currentIndex];

    return (
        <section id="testimonios" className="py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                        Lo que dicen{" "}
                        <span className="text-gradient-premium">nuestros clientes</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Miles de familias confÃ­an en nosotros para el cuidado de sus mascotas
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div
                        ref={cardRef}
                        className="bg-card rounded-3xl p-8 md:p-12 shadow-premium border border-border"
                    >
                        <div className="flex flex-col md:flex-row gap-8 items-center">
                            <Avatar className="w-24 h-24 border-4 border-primary/20">
                                <AvatarImage src={current.image} />
                                <AvatarFallback>{current.name[0]}</AvatarFallback>
                            </Avatar>

                            <div className="flex-1 text-center md:text-left">
                                <div className="flex gap-1 justify-center md:justify-start mb-4">
                                    {[...Array(current.rating)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className="w-5 h-5 fill-accent text-accent"
                                        />
                                    ))}
                                </div>

                                <p className="text-lg md:text-xl text-foreground mb-6 leading-relaxed italic">
                                    "{current.text}"
                                </p>

                                <div>
                                    <p className="font-bold text-foreground text-lg">{current.name}</p>
                                    <p className="text-muted-foreground">{current.pet}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-center gap-4 mt-8">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={prevTestimonial}
                            className="rounded-full hover-scale"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </Button>

                        <div className="flex gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                        index === currentIndex
                                            ? "bg-primary w-8"
                                            : "bg-muted-foreground/30"
                                    }`}
                                />
                            ))}
                        </div>

                        <Button
                            variant="outline"
                            size="icon"
                            onClick={nextTestimonial}
                            className="rounded-full hover-scale"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
