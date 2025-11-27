// src/components/landing/MethodSection.tsx
import { useEffect, useRef } from "react";
import { Calendar, FileText, Search, Heart, CheckCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MethodSection = () => {
    const timelineRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<SVGPathElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Set initial state explicitly
            if (timelineRef.current) {
                gsap.set(timelineRef.current.children, { opacity: 1, y: 0, rotateY: 0 });
            }

            if (lineRef.current) {
                gsap.set(lineRef.current, { strokeDashoffset: 0 });
            }

            if (timelineRef.current) {
                gsap.from(timelineRef.current.children, {
                    scrollTrigger: {
                        trigger: timelineRef.current,
                        start: "top 70%",
                        toggleActions: "play none none reset",
                    },
                    opacity: 0,
                    y: 50,
                    rotateY: 15,
                    stagger: 0.2,
                    duration: 0.8,
                    ease: "power3.out",
                });
            }

            if (lineRef.current) {
                gsap.fromTo(
                    lineRef.current,
                    { strokeDashoffset: 1000 },
                    {
                        scrollTrigger: {
                            trigger: lineRef.current,
                            start: "top 70%",
                            toggleActions: "play none none reset",
                        },
                        strokeDashoffset: 0,
                        duration: 2,
                        ease: "power2.inOut",
                    }
                );
            }
        }, timelineRef);

        return () => {
            ctx.revert();
            // Ensure elements are visible on cleanup
            if (timelineRef.current) {
                gsap.set(timelineRef.current.children, { clearProps: "all" });
            }
            if (lineRef.current) {
                gsap.set(lineRef.current, { clearProps: "all" });
            }
        };
    }, []);

    const steps = [
        {
            icon: Calendar,
            title: "Agenda tu cita",
            description: "Reserva fácilmente por WhatsApp o teléfono",
        },
        {
            icon: FileText,
            title: "Evaluación médica",
            description: "Revisión completa del historial y estado actual",
        },
        {
            icon: Search,
            title: "Diagnóstico",
            description: "Análisis detallado con equipos especializados",
        },
        {
            icon: Heart,
            title: "Tratamiento",
            description: "Plan personalizado según las necesidades",
        },
        {
            icon: CheckCircle,
            title: "Seguimiento",
            description: "Control continuo hasta la recuperación total",
        },
    ];

    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                        Nuestro{" "}
                        <span className="text-gradient-premium">Método</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Un proceso profesional diseñado para garantizar la mejor atención
                    </p>
                </div>

                <div className="relative">
                    {/* Connecting line */}
                    <svg
                        className="absolute top-16 left-0 w-full h-2 hidden lg:block"
                        style={{ zIndex: 0 }}
                    >
                        <path
                            ref={lineRef}
                            d="M 0 10 Q 250 10 500 10 T 1000 10"
                            stroke="hsl(var(--primary))"
                            strokeWidth="2"
                            fill="none"
                            strokeDasharray="1000"
                            strokeDashoffset="1000"
                            opacity="0.3"
                        />
                    </svg>

                    <div
                        ref={timelineRef}
                        className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10"
                    >
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className="bg-card rounded-2xl p-6 shadow-elegant hover:shadow-premium transition-smooth border border-border text-center hover-scale"
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                                    <step.icon className="w-8 h-8 text-white" />
                                </div>
                                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3">
                                    <span className="text-sm font-bold text-accent">{index + 1}</span>
                                </div>
                                <h3 className="text-lg font-bold mb-2 text-foreground">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-muted-foreground">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MethodSection;