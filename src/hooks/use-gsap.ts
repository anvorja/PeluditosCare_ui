// src/hooks/use-gsap.ts
import { useContext, useEffect, useRef, MutableRefObject, DependencyList } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GsapContext, GsapAnimationConfig } from '@/contexts/GsapContext';

gsap.registerPlugin(ScrollTrigger);

/**
 * Tipo que acepta tanto HTMLElement como SVGElement
 */
type AnimatableElement = HTMLElement | SVGElement;

/**
 * Hook personalizado para usar GSAP
 * Proporciona acceso limpio al contexto de animaciones
 */
export const useGsap = () => {
    const context = useContext(GsapContext);

    if (!context) {
        throw new Error('useGsap debe ser usado dentro de un GsapProvider');
    }

    return context;
};

/**
 * Hook para animaciones simples con cleanup automático
 * @param elementRef - Referencia al elemento a animar (HTML o SVG)
 * @param animationConfig - Configuración de la animación
 * @param dependencies - Dependencias para re-ejecutar la animación
 */
export const useGsapAnimation = (
    elementRef: MutableRefObject<AnimatableElement | null>,
    animationConfig: GsapAnimationConfig,
    dependencies: DependencyList = []
) => {
    const { registerAnimation, cleanupAnimation, isReady } = useGsap();
    const animationIdRef = useRef<string | null>(null);

    useEffect(() => {
        if (!isReady || !elementRef?.current) return;

        // Registrar animación
        animationIdRef.current = registerAnimation(elementRef as MutableRefObject<HTMLElement | null>, animationConfig);

        // Cleanup
        return () => {
            if (elementRef?.current) {
                cleanupAnimation(elementRef as MutableRefObject<HTMLElement | null>);
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isReady, elementRef, ...dependencies]);

    return animationIdRef;
};

/**
 * Configuración para animación stagger
 */
interface StaggerConfig {
    initialState?: gsap.TweenVars;
    from: gsap.TweenVars;
    stagger?: number | gsap.StaggerVars;
    scrollTrigger?: ScrollTrigger.Vars | boolean;
}

/**
 * Hook para animar múltiples elementos con stagger
 * @param containerRef - Referencia al contenedor de elementos
 * @param animationConfig - Configuración de la animación
 * @param dependencies - Dependencias para re-ejecutar la animación
 */
export const useGsapStagger = (
    containerRef: MutableRefObject<HTMLElement | null>,
    animationConfig: StaggerConfig,
    dependencies: DependencyList = []
) => {
    const { isReady } = useGsap();

    useEffect(() => {
        if (!isReady || !containerRef?.current) return;

        const container = containerRef.current;
        const children = Array.from(container.children) as HTMLElement[];

        // Establecer estado inicial
        if (animationConfig.initialState) {
            children.forEach(child => {
                gsap.set(child, animationConfig.initialState!);
            });
        }

        // Crear animación con stagger
        const animation = gsap.from(children, {
            ...animationConfig.from,
            stagger: animationConfig.stagger || 0.1,
            scrollTrigger: animationConfig.scrollTrigger ? {
                trigger: container,
                start: 'top 80%',
                toggleActions: 'play none none reset',
                ...(typeof animationConfig.scrollTrigger === 'object' ? animationConfig.scrollTrigger : {}),
            } : undefined,
        });

        // Cleanup
        return () => {
            animation.kill();
            children.forEach(child => {
                gsap.set(child, { clearProps: 'all' });
            });
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isReady, containerRef, ...dependencies]);
};

/**
 * Hook para animaciones de scroll más avanzadas
 * @param elementRef - Referencia al elemento (HTML o SVG)
 * @param scrollConfig - Configuración del ScrollTrigger
 * @param dependencies - Dependencias
 */
export const useGsapScroll = (
    elementRef: MutableRefObject<AnimatableElement | null>,
    scrollConfig: ScrollTrigger.Vars,
    dependencies: DependencyList = []
) => {
    const { isReady, refreshScrollTrigger } = useGsap();

    useEffect(() => {
        if (!isReady || !elementRef?.current) return;

        const element = elementRef.current;

        const scrollTrigger = ScrollTrigger.create({
            trigger: element,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reset',
            ...scrollConfig,
        });

        // Refrescar después de crear
        setTimeout(() => refreshScrollTrigger(), 100);

        return () => {
            scrollTrigger.kill();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isReady, elementRef, refreshScrollTrigger, ...dependencies]);
};