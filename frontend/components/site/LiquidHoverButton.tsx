"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface LiquidHoverButtonProps {
    href: string;
    children: React.ReactNode;
    className?: string;
}

export const LiquidHoverButton: React.FC<LiquidHoverButtonProps> = ({
    href,
    children,
    className,
}) => {
    const [hovered, setHovered] = useState(false);
    const [coords, setCoords] = useState({ x: 0, y: 0 });
    const buttonRef = useRef<HTMLAnchorElement>(null);

    const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            setCoords({ x, y });
        }
        setHovered(true);
    };

    const handleMouseLeave = () => {
        setHovered(false);
    };

    return (
        <Link
            ref={buttonRef}
            href={href}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={cn(
                "relative flex items-center justify-center overflow-hidden transition-all duration-500",
                // Base shape styles
                "px-6 py-3",
                // Color & Shape
                "bg-indigo-600",
                hovered ? "rounded-none" : "rounded-full",
                className
            )}
        >
            {/* 1. Base Layer Text (Idle State) */}
            <span className="relative z-10 text-white font-bold uppercase tracking-wide font-sans">
                {children}
            </span>

            {/* 2. Overlay Layer (Hover State) */}
            {/* White Background, Blue Mono Text */}
            {/* We use clipPath circle() to reveal this layer from the cursor point */}
            <motion.div
                initial={{ clipPath: `circle(0% at ${coords.x}px ${coords.y}px)` }}
                animate={{
                    clipPath: hovered
                        ? `circle(150% at ${coords.x}px ${coords.y}px)`
                        : `circle(0% at ${coords.x}px ${coords.y}px)`,
                }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }} // Custom cubic-bezier
                className="absolute inset-0 bg-white z-20 flex items-center justify-center"
                style={{ backgroundColor: "#ffffff" }}
            >
                <span className="text-blue-600 font-extrabold font-mono uppercase tracking-wide">
                    {children}
                </span>
            </motion.div>

            {/* Shadow Effect */}
            {/* We can add a separate shadow element or apply it to the container via className */}
        </Link>
    );
};
