"use client";

import { cn } from "@/lib/utils";
import { Menu, Bell } from "lucide-react";

interface HeaderProps {
    title?: string;
    rightAction?: React.ReactNode;
    className?: string;
}

export default function Header({ title, rightAction, className }: HeaderProps) {
    return (
        <header
            className={cn(
                "sticky top-0 z-40 w-full flex items-center justify-between px-4 py-2 bg-card border-b border-border",
                "h-[var(--header-height)]",
                className
            )}
        >
            <div className="flex size-12 shrink-0 items-center">
                <Menu className="text-foreground" />
            </div>

            <h1 className="text-foreground text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
                {title || "내 쿠폰함"}
            </h1>

            <div className="flex w-12 items-center justify-end">
                {rightAction || (
                    <button className="flex items-center justify-center size-10 rounded-lg text-foreground">
                        <Bell />
                    </button>
                )}
            </div>
        </header>
    );
}
