// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
//
// gsap.registerPlugin(ScrollTrigger);
//
// const StatsSection = () => {
//   const statsRef = useRef<HTMLDivElement>(null);
//
//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       if (statsRef.current) {
//         const stats = statsRef.current.querySelectorAll(".stat-number");
//
//         stats.forEach((stat) => {
//           const target = parseInt(stat.getAttribute("data-target") || "0");
//
//           gsap.from(stat, {
//             scrollTrigger: {
//               trigger: stat,
//               start: "top 80%",
//             },
//             textContent: 0,
//             duration: 2,
//             ease: "power1.out",
//             snap: { textContent: 1 },
//             onUpdate: function () {
//               const value = Math.ceil(parseFloat(stat.textContent || "0"));
//               stat.textContent = value.toLocaleString();
//             },
//           });
//         });
//       }
//     });
//
//     return () => ctx.revert();
//   }, []);
//
//   const stats = [
//     {
//       value: 1200,
//       suffix: "+",
//       label: "Mascotas atendidas",
//       description: "Con amor y profesionalismo",
//     },
//     {
//       value: 98,
//       suffix: "%",
//       label: "Satisfacción",
//       description: "De nuestros clientes",
//     },
//     {
//       value: 5,
//       suffix: "+",
//       label: "Veterinarios certificados",
//       description: "Altamente capacitados",
//     },
//     {
//       value: 12,
//       suffix: "+",
//       label: "Años de experiencia",
//       description: "Cuidando lo que amas",
//     },
//   ];
//
//   return (
//     <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
//       <div className="container mx-auto px-4">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
//             Clínica{" "}
//             <span className="text-gradient-premium">en números</span>
//           </h2>
//         </div>
//
//         <div
//           ref={statsRef}
//           className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
//         >
//           {stats.map((stat, index) => (
//             <div
//               key={index}
//               className="text-center bg-card rounded-2xl p-8 shadow-elegant hover:shadow-premium transition-smooth border border-border hover-scale"
//             >
//               <div className="text-5xl md:text-6xl font-bold mb-2 text-gradient-premium">
//                 <span className="stat-number" data-target={stat.value}>
//                   0
//                 </span>
//                 {stat.suffix}
//               </div>
//               <h3 className="text-xl font-bold mb-2 text-foreground">
//                 {stat.label}
//               </h3>
//               <p className="text-muted-foreground">{stat.description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };
//
// export default StatsSection;

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const StatsSection = () => {
    const statsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (statsRef.current) {
                const stats = statsRef.current.querySelectorAll(".stat-number");

                // Set initial state
                stats.forEach((stat) => {
                    gsap.set(stat, { opacity: 1 });
                });

                stats.forEach((stat) => {
                    const target = parseInt(stat.getAttribute("data-target") || "0");

                    gsap.from(stat, {
                        scrollTrigger: {
                            trigger: stat,
                            start: "top 80%",
                            toggleActions: "play none none reset",
                        },
                        textContent: 0,
                        duration: 2,
                        ease: "power1.out",
                        snap: { textContent: 1 },
                        onUpdate: function () {
                            const value = Math.ceil(parseFloat(stat.textContent || "0"));
                            stat.textContent = value.toLocaleString();
                        },
                    });
                });
            }
        }, statsRef);

        return () => {
            ctx.revert();
            // Ensure stats are visible on cleanup
            if (statsRef.current) {
                const stats = statsRef.current.querySelectorAll(".stat-number");
                stats.forEach((stat) => {
                    gsap.set(stat, { clearProps: "all" });
                });
            }
        };
    }, []);

    const stats = [
        {
            value: 1200,
            suffix: "+",
            label: "Mascotas atendidas",
            description: "Con amor y profesionalismo",
        },
        {
            value: 98,
            suffix: "%",
            label: "Satisfacción",
            description: "De nuestros clientes",
        },
        {
            value: 5,
            suffix: "+",
            label: "Veterinarios certificados",
            description: "Altamente capacitados",
        },
        {
            value: 12,
            suffix: "+",
            label: "Años de experiencia",
            description: "Cuidando lo que amas",
        },
    ];

    return (
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                        Clínica{" "}
                        <span className="text-gradient-premium">en números</span>
                    </h2>
                </div>

                <div
                    ref={statsRef}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="text-center bg-card rounded-2xl p-8 shadow-elegant hover:shadow-premium transition-smooth border border-border hover-scale"
                        >
                            <div className="text-5xl md:text-6xl font-bold mb-2 text-gradient-premium">
                <span className="stat-number" data-target={stat.value}>
                  0
                </span>
                                {stat.suffix}
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-foreground">
                                {stat.label}
                            </h3>
                            <p className="text-muted-foreground">{stat.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;