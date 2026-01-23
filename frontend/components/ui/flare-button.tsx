"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface FlareButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    className?: string;
}

export const FlareButton = ({ children, className, ...props }: FlareButtonProps) => {
    const ref = useRef<HTMLButtonElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const clientX = e.clientX - rect.left;
        const clientY = e.clientY - rect.top;

        // Map to percentage (0-100)
        const xPct = (clientX / rect.width) * 100;
        const yPct = (clientY / rect.height) * 100;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
        setIsHovered(true);
        handleMouseMove(e); // Set initial position immediately
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        // Optional: Animate out towards the exit direction if we wanted to match the GSAP code strictly,
        // but a simple fade/scale out is usually cleaner in React. 
        // The GSAP code pushes it +20/-20 based on exit. 
        // For now, simple scale out at last position is fine.
    };

    return (
        <button
            ref={ref}
            className={cn(
                "relative overflow-hidden rounded-full border border-white/20 bg-transparent px-8 py-3 text-lg font-semibold text-white transition-colors duration-200 group",
                "hover:text-slate-900 hover:border-transparent", // Text becomes dark on hover (as bg becomes white)
                className
            )}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            {...props}
        >
            {/* Flair Circle */}
            <motion.div
                className="pointer-events-none absolute left-0 top-0 -z-10 aspect-square w-[170%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
                style={{
                    left: useMotionTemplate`${x}%`,
                    top: useMotionTemplate`${y}%`,
                    scale: isHovered ? 1 : 0,
                }}
                transition={{
                    scale: { type: "spring", stiffness: 300, damping: 30 }, // Snappy but smooth
                    left: { type: "spring", stiffness: 400, damping: 30 }, // Follows fast
                    top: { type: "spring", stiffness: 400, damping: 30 },
                }}
            />

            <span className="relative z-10">{children}</span>
        </button>
    );
};
