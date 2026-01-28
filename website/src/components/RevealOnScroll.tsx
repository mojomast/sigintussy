"use client";

import { useEffect, useRef, useState } from "react";

interface RevealProps {
    children: React.ReactNode;
    className?: string; // Additional classes (e.g., 'reveal-stagger')
    threshold?: number;
}

export default function RevealOnScroll({ children, className = "", threshold = 0.1 }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect(); // Only animate once
                }
            },
            { threshold }
        );

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [threshold]);

    // Combine the basic 'reveal' class (which has the opacity/transform styles)
    // with any passed classes (like 'reveal-stagger') and the visibility state.
    return (
        <div ref={ref} className={`reveal ${className} ${isVisible ? "visible" : ""}`}>
            {children}
        </div>
    );
}
