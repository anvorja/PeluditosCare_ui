// src/providers/GsapProvider.tsx
import { useState, useEffect, useCallback, useRef, ReactNode, MutableRefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GsapContext, GsapAnimationConfig } from '@/contexts/GsapContext';

// Registrar plugin
gsap.registerPlugin(ScrollTrigger);

/**
 * Tipo que acepta tanto HTMLElement como SVGElement
 */
type AnimatableElement = HTMLElement | SVGElement;

interface AnimationData {
    element: AnimatableElement;
    config: GsapAnimationConfig;
    ctx: gsap.Context;
}

interface GsapProviderProps {
    children: ReactNode;
}

/**
 * Provider de GSAP
 * Maneja toda la lógica de animaciones y estado
 */
const GsapProvider = ({ children }: GsapProviderProps) => {
    const [isReady, setIsReady] = useState<boolean>(false);
    const animationsRef = useRef<Map<string, AnimationData>>(new Map());
    const contextsRef = useRef<Map<string, gsap.Context>>(new Map());

    // Inicializar GSAP al montar
    useEffect(() => {
        // Configuración global de GSAP
        gsap.defaults({
            ease: 'power3.out',
            duration: 0.8,
        });

        // Configuración de ScrollTrigger
        ScrollTrigger.config({
            ignoreMobileResize: true,
        });

        setIsReady(true);

        // Capturar las referencias actuales para el cleanup
        const currentAnimations = animationsRef.current;
        const currentContexts = contextsRef.current;

        // Cleanup al desmontar
        return () => {
            // Limpiar todos los ScrollTriggers
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());

            // Limpiar todos los contextos usando las referencias capturadas
            currentContexts.forEach(ctx => ctx.revert());

            // Limpiar el mapa usando las referencias capturadas
            currentAnimations.clear();
            currentContexts.clear();
        };
    }, []); // Dependencias vacías - solo se ejecuta una vez

    // Refrescar ScrollTrigger cuando cambia el tamaño de ventana
    useEffect(() => {
        const handleResize = () => {
            ScrollTrigger.refresh();
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    /**
     * Registrar una animación para un elemento
     */
    const registerAnimation = useCallback((
        elementRef: MutableRefObject<AnimatableElement | null>,
        animationConfig: GsapAnimationConfig
    ): string | null => {
        if (!elementRef?.current || !isReady) return null;

        const element = elementRef.current;
        const elementId = animationConfig.id || `animation-${Date.now()}-${Math.random()}`;

        // Crear contexto GSAP para esta animación
        const ctx = gsap.context(() => {
            // Establecer estado inicial si existe
            if (animationConfig.initialState) {
                gsap.set(element, animationConfig.initialState);
            }

            // Aplicar animación FROM si existe
            if (animationConfig.from) {
                const fromConfig: gsap.TweenVars = { ...animationConfig.from };

                // Agregar ScrollTrigger si está configurado
                if (animationConfig.scrollTrigger) {
                    fromConfig.scrollTrigger = {
                        trigger: element,
                        start: 'top 80%',
                        toggleActions: 'play none none reset',
                        ...(typeof animationConfig.scrollTrigger === 'object' ? animationConfig.scrollTrigger : {}),
                    };
                }

                gsap.from(element, fromConfig);
            }

            // Aplicar animación TO si existe
            if (animationConfig.to) {
                const toConfig: gsap.TweenVars = { ...animationConfig.to };

                if (animationConfig.scrollTrigger && !animationConfig.from) {
                    toConfig.scrollTrigger = {
                        trigger: element,
                        start: 'top 80%',
                        toggleActions: 'play none none reset',
                        ...(typeof animationConfig.scrollTrigger === 'object' ? animationConfig.scrollTrigger : {}),
                    };
                }

                gsap.to(element, toConfig);
            }

            // Aplicar animación FROMTO si existe
            if (animationConfig.fromTo) {
                const [fromState, toState] = animationConfig.fromTo;
                const toConfig: gsap.TweenVars = { ...toState };

                if (animationConfig.scrollTrigger) {
                    toConfig.scrollTrigger = {
                        trigger: element,
                        start: 'top 80%',
                        toggleActions: 'play none none reset',
                        ...(typeof animationConfig.scrollTrigger === 'object' ? animationConfig.scrollTrigger : {}),
                    };
                }

                gsap.fromTo(element, fromState, toConfig);
            }
        }, element);

        // Guardar contexto y animación
        contextsRef.current.set(elementId, ctx);
        animationsRef.current.set(elementId, {
            element,
            config: animationConfig,
            ctx,
        });

        return elementId;
    }, [isReady]);

    /**
     * Limpiar animaciones de un elemento
     */
    const cleanupAnimation = useCallback((elementRef: MutableRefObject<AnimatableElement | null>) => {
        if (!elementRef?.current) return;

        const element = elementRef.current;

        // Buscar y limpiar todas las animaciones de este elemento
        animationsRef.current.forEach((animation, id) => {
            if (animation.element === element) {
                // Revertir contexto
                if (animation.ctx) {
                    animation.ctx.revert();
                }

                // Limpiar propiedades
                gsap.set(element, { clearProps: 'all' });

                // Remover del mapa
                animationsRef.current.delete(id);
                contextsRef.current.delete(id);
            }
        });
    }, []);

    /**
     * Refrescar ScrollTrigger manualmente
     */
    const refreshScrollTrigger = useCallback(() => {
        ScrollTrigger.refresh();
    }, []);

    /**
     * Pausar todas las animaciones
     */
    const pauseAllAnimations = useCallback(() => {
        gsap.globalTimeline.pause();
    }, []);

    /**
     * Reanudar todas las animaciones
     */
    const resumeAllAnimations = useCallback(() => {
        gsap.globalTimeline.resume();
    }, []);

    const value = {
        registerAnimation,
        cleanupAnimation,
        refreshScrollTrigger,
        pauseAllAnimations,
        resumeAllAnimations,
        isReady,
    };

    return (
        <GsapContext.Provider value={value}>
            {children}
        </GsapContext.Provider>
    );
};

export default GsapProvider;