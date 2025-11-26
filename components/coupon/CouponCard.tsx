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
            <div className="flex flex-col gap-4 bg-card rounded-xl shadow-sm border border-border p-4 justify-between transition-all hover:scale-[1.01] active:scale-[0.99]">
                <div className="flex items-start gap-4">
                    {/* Image - 70px Square with rounded corners */}
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-[70px] shrink-0 bg-muted flex items-center justify-center overflow-hidden">
                        {coupon.image ? (
                            <img src={coupon.image} alt={coupon.name} className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-xs text-muted-foreground">No Img</span>
                        )}
                    </div>

                    <div className="flex flex-1 flex-col justify-center gap-0.5 min-w-0">
                        <p className="text-foreground text-base font-bold leading-normal truncate">{coupon.brand}</p>
                        <p className="text-muted-foreground text-sm font-medium leading-normal truncate">{coupon.name}</p>
                        <p className="text-muted-foreground/70 text-xs font-normal leading-normal pt-1">
                            {isExpired ? "만료됨" : `${expiryDate.toLocaleDateString()} 까지`}
                        </p>
                    </div>

                    <div className="shrink-0 flex flex-col items-end gap-2">
                        {isImminent && !isExpired && (
                            <div className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                                D-{diffDays}
                            </div>
                        )}
                        {/* Bag Icon placeholder using Lucide or similar if needed, or just empty for now */}
                    </div>
                </div>
            </div>
        </Link>
    );
}
