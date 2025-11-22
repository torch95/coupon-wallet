"use client";

import Link from "next/link";
import { Coupon } from "@/context/CouponContext";
import { cn } from "@/lib/utils";

interface CouponCardProps {
    coupon: Coupon;
}

export default function CouponCard({ coupon }: CouponCardProps) {
    const expiryDate = new Date(coupon.expiryDate);
    const now = new Date();
    const diffTime = expiryDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const isImminent = diffDays <= 3 && diffDays >= 0;
    const isExpired = diffDays < 0;

    return (
        <Link href={`/coupon/${coupon.id}`}>
            <div className="card flex items-center gap-4 hover:scale-[1.02] transition-all duration-300 cursor-pointer relative overflow-hidden group border-0">
                {/* Status Indicator Stripe - Now a soft glow */}
                <div className={cn(
                    "absolute left-0 top-0 bottom-0 w-1.5",
                    isExpired ? "bg-muted" : isImminent ? "bg-destructive shadow-[0_0_10px_rgba(255,100,100,0.5)]" : "bg-primary shadow-[0_0_10px_rgba(100,100,255,0.5)]"
                )} />

                {/* Image Placeholder - Rounded and Shadowed */}
                <div className="w-16 h-16 bg-white/50 rounded-2xl flex-shrink-0 flex items-center justify-center text-xs text-muted-foreground overflow-hidden shadow-sm ml-2">
                    {coupon.image ? (
                        <img src={coupon.image} alt={coupon.name} className="w-full h-full object-cover" />
                    ) : (
                        <span>No Img</span>
                    )}
                </div>

                <div className="flex-1 min-w-0 py-1">
                    <div className="flex justify-between items-start">
                        <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{coupon.brand}</span>
                        {isImminent && !isExpired && (
                            <span className="text-[10px] font-bold text-white bg-destructive px-2 py-0.5 rounded-full shadow-sm animate-pulse">
                                D-{diffDays}
                            </span>
                        )}
                    </div>
                    <h3 className="text-base font-bold truncate mt-0.5">{coupon.name}</h3>
                    <p className={cn("text-xs mt-1 font-medium", isExpired ? "text-muted-foreground" : "text-primary")}>
                        {isExpired ? "Expired" : `Valid until ${expiryDate.toLocaleDateString()}`}
                    </p>
                </div>

                {/* Chevron Icon for affordance */}
                <div className="text-muted-foreground/30 group-hover:text-primary/50 transition-colors pr-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                </div>
            </div>
        </Link>
    );
}
