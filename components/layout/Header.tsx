"use client";

import { cn } from "@/lib/utils";

interface HeaderProps {
    title?: string;
    rightAction?: React.ReactNode;
    className?: string;
}

export default function Header({ title, rightAction, className }: HeaderProps) {
    return (
        <header
            className={cn(
                "sticky top-0 z-40 w-full flex items-center justify-between px-6 transition-all duration-300",
                "h-[var(--header-height)]",
                "bg-white/60 backdrop-blur-xl border-b border-white/20 shadow-sm",
                className
            )}
        >
            <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent truncate">
                {title || "CouponMoa"}
            </h1>
            <div className="flex items-center gap-3">{rightAction}</div>
        </header>
    );
}
