"use client";
import React from "react";
import { usePathname } from "next/navigation";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isDashboard = pathname?.startsWith("/dashboard") || pathname === "/book-demo";

    if (isDashboard) {
        return <>{children}</>;
    }

    return (
        <>
            <Nav />
            <div className="min-h-screen pt-20">
                {children}
            </div>
            <Footer />
        </>
    );
}
