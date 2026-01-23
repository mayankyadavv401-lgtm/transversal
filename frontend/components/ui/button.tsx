"use client";

import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
};

export const Button: React.FC<ButtonProps> = ({ asChild, variant = "default", size = "default", className = "", children, ...props }) => {
  const base = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:pointer-events-none shadow-sm";

  const variants: Record<string, string> = {
    default: "bg-indigo-600 hover:bg-blue-600 text-white border border-transparent shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]",
    outline: "bg-transparent border border-white/20 hover:bg-white/10 text-white",
    ghost: "bg-transparent hover:bg-white/5 text-slate-300 hover:text-white",
  };

  const sizes: Record<string, string> = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
  };

  const classes = `${base} ${variants[variant] ?? variants.default} ${sizes[size] ?? sizes.default} ${className}`.trim();

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      className: `${classes} ${(children as any).props?.className ?? ""}`.trim(),
    });
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
