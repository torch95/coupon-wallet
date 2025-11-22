"use client";

import { useParams, useRouter } from "next/navigation";
import { useCoupons } from "@/context/CouponContext";
import Header from "@/components/layout/Header";
import Barcode from "react-barcode";
import { ArrowLeft, Sun, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function CouponDetail() {
    const { id } = useParams();
    const router = useRouter();
    const { coupons, updateCoupon, deleteCoupon } = useCoupons();
    const coupon = coupons.find((c) => c.id === id);

    const [isMaxBrightness, setIsMaxBrightness] = useState(false);

    if (!coupon) {
        return <div className="p-4">Coupon not found</div>;
    }

    const handleDelete = () => {
        if (confirm("Are you sure you want to delete this coupon?")) {
            deleteCoupon(coupon.id);
            router.back();
        }
    };

    const toggleStatus = () => {
        updateCoupon(coupon.id, {
            status: coupon.status === 'active' ? 'used' : 'active'
        });
    };

    return (
        <div className={cn("min-h-screen pb-24 transition-all duration-500", isMaxBrightness ? "bg-white brightness-150" : "")}>
            <Header
                title={coupon.brand}
                className={isMaxBrightness ? "opacity-0 pointer-events-none" : ""}
                rightAction={
                    <button onClick={handleDelete} className="p-2 text-destructive/80 hover:text-destructive hover:bg-destructive/10 rounded-full transition-colors">
                        <Trash2 size={20} />
                    </button>
                }
            />

            <div className="container py-6 flex flex-col items-center gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Image */}
                <div className="w-full aspect-video bg-white/50 rounded-3xl overflow-hidden flex items-center justify-center shadow-lg border border-white/20 relative group">
                    {coupon.image ? (
                        <img src={coupon.image} alt={coupon.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                        <span className="text-muted-foreground font-medium">No Image</span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </div>

                {/* Info */}
                <div className="w-full text-center space-y-2">
                    <h2 className="text-3xl font-extrabold tracking-tight text-foreground">{coupon.name}</h2>
                    <p className="text-muted-foreground font-medium bg-muted/50 px-4 py-1 rounded-full inline-block">
                        Valid until {new Date(coupon.expiryDate).toLocaleDateString()}
                    </p>
                </div>

                {/* Barcode Section */}
                <div className="w-full bg-white p-8 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center gap-6 transform transition-all hover:scale-[1.01]">
                    <div className="w-full overflow-hidden flex justify-center opacity-90 hover:opacity-100 transition-opacity">
                        <Barcode value={coupon.barcode} width={2.5} height={100} displayValue={true} fontSize={18} background="transparent" />
                    </div>

                    <button
                        onClick={() => setIsMaxBrightness(!isMaxBrightness)}
                        className={cn(
                            "flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 shadow-sm hover:shadow-md active:scale-95",
                            isMaxBrightness
                                ? "bg-yellow-400 text-yellow-900 shadow-yellow-200"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        )}
                    >
                        <Sun size={18} className={isMaxBrightness ? "animate-spin-slow" : ""} />
                        {isMaxBrightness ? "Dim Brightness" : "Max Brightness"}
                    </button>
                </div>

                {/* Actions */}
                <div className="w-full grid grid-cols-1 gap-4 mt-2">
                    <button
                        onClick={toggleStatus}
                        className={cn(
                            "btn w-full py-4 text-lg shadow-lg hover:shadow-xl transition-all active:scale-95",
                            coupon.status === 'active'
                                ? "btn-primary"
                                : "bg-gray-200 text-gray-500 hover:bg-gray-300"
                        )}
                    >
                        {coupon.status === 'active' ? "Mark as Used" : "Mark as Active"}
                    </button>
                </div>
            </div>
        </div>
    );
}
