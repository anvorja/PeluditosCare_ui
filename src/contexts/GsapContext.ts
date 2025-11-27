// src/contexts/GsapContext.ts
import { createContext, MutableRefObject } from 'react';

/**
 * Tipo que acepta tanto HTMLElement como SVGElement
 */
type AnimatableElement = HTMLElement | SVGElement;

/**
 * Configuración de animación para GSAP
 */
export interface GsapAnimationConfig {
    id?: string;
    initialState?: gsap.TweenVars;
    from?: gsap.TweenVars;
    to?: gsap.TweenVars;
    fromTo?: [gsap.TweenVars, gsap.TweenVars];
    scrollTrigger?: ScrollTrigger.Vars | boolean;
}

/**
 * Tipo del contexto GSAP
 */
export interface GsapContextType {
    registerAnimation: (
        elementRef: MutableRefObject<AnimatableElement | null>,
        animationConfig: GsapAnimationConfig
    ) => string | null;
    cleanupAnimation: (elementRef: MutableRefObject<AnimatableElement | null>) => void;
    refreshScrollTrigger: () => void;
    pauseAllAnimations: () => void;
    resumeAllAnimations: () => void;
    isReady: boolean;
}

/**
 * Contexto para animaciones GSAP
 * Define la estructura sin implementación (Interfaz)
 */
export const GsapContext = createContext<GsapContextType>({
    registerAnimation: () => null,
    cleanupAnimation: () => {},
    refreshScrollTrigger: () => {},
    pauseAllAnimations: () => {},
    resumeAllAnimations: () => {},
    isReady: false,
});