"use client";

import { useParams, useRouter } from "next/navigation";
import { useCoupons } from "@/context/CouponContext";
import Barcode from "react-barcode";
import { ArrowLeft, Gift, Clock, ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function CouponDetail() {
    const { id } = useParams();
    const router = useRouter();
    const { coupons, updateCoupon } = useCoupons();
    const coupon = coupons.find((c) => c.id === id);

    const [isDetailsOpen, setIsDetailsOpen] = useState(false);

    if (!coupon) {
        return <div className="p-4">Coupon not found</div>;
    }

    const toggleStatus = () => {
        updateCoupon(coupon.id, {
            status: coupon.status === 'active' ? 'used' : 'active'
        });
        router.back();
    };

    return (
        <div className="min-h-screen bg-background pb-24 text-foreground">
            {/* Top App Bar */}
            <header className="flex items-center bg-background sticky top-0 z-10 p-4 pb-2 justify-between">
                <button onClick={() => router.back()} className="flex size-10 shrink-0 items-center justify-center rounded-full text-foreground hover:bg-muted transition-colors">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">쿠폰 상세</h1>
                <div className="size-10 shrink-0"></div>
            </header>

            <main className="flex flex-col flex-1">
                {/* Coupon Image (Hero) */}
                <div className="px-4 pt-2">
                    <div className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden rounded-xl min-h-[240px] bg-muted relative">
                        {coupon.image ? (
                            <img src={coupon.image} alt={coupon.name} className="absolute inset-0 w-full h-full object-cover" />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">No Image</div>
                        )}
                    </div>
                </div>

                {/* Coupon Info */}
                <div className="px-4">
                    <div className="flex items-center gap-4 py-4 min-h-14 justify-between border-b border-border">
                        <div className="flex items-center gap-4">
                            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12 bg-muted flex items-center justify-center overflow-hidden">
                                {/* Brand Logo Placeholder - using first letter if no logo */}
                                <span className="text-lg font-bold text-muted-foreground">{coupon.brand.charAt(0)}</span>
                            </div>
                            <p className="text-base font-medium leading-normal flex-1">{coupon.brand}</p>
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold leading-tight pt-5 pb-2">{coupon.name}</h2>

                    <div className="flex items-center gap-2 pt-2 pb-6">
                        <Clock size={20} className="text-red-500" />
                        <p className="text-base font-semibold">
                            <span className="text-muted-foreground">유효기간: </span>
                            <span className="text-red-500">~{new Date(coupon.expiryDate).toLocaleDateString()}</span>
                        </p>
                    </div>
                </div>

                {/* Barcode Area */}
                <div className="flex flex-col items-center gap-4 bg-card rounded-xl mx-4 p-6 shadow-sm border border-border">
                    <div className="w-full max-w-sm overflow-hidden flex justify-center">
                        <Barcode value={coupon.barcode} width={2} height={80} displayValue={false} background="transparent" />
                    </div>
                    <div className="text-center">
                        <p className="text-sm text-muted-foreground mb-1">쿠폰 번호</p>
                        <p className="text-lg font-semibold tracking-widest">{coupon.barcode}</p>
                    </div>
                </div>

                {/* Details Section */}
                <div className="px-4 mt-6">
                    <button
                        onClick={() => setIsDetailsOpen(!isDetailsOpen)}
                        className="w-full flex cursor-pointer items-center justify-between py-3 font-medium text-foreground"
                    >
                        교환 안내 및 유의사항
                        <ChevronDown size={20} className={cn("transition-transform", isDetailsOpen ? "rotate-180" : "")} />
                    </button>
                    {isDetailsOpen && (
                        <div className="pb-4 text-muted-foreground text-sm leading-relaxed">
                            <ul className="list-disc pl-5 space-y-2">
                                <li>본 상품은 매장 재고 상황에 따라 교환이 불가능할 수 있습니다.</li>
                                <li>환불, 교환, 재발행, 기간 연장이 불가합니다.</li>
                                <li>표시된 유효기간 내에만 사용 가능합니다.</li>
                            </ul>
                        </div>
                    )}
                </div>
            </main>

            {/* Floating Action Buttons */}
            <footer className="fixed bottom-0 left-0 right-0 z-10 bg-background/80 backdrop-blur-sm p-4 border-t border-border">
                <div className="grid grid-cols-2 gap-3 max-w-[480px] mx-auto">
                    <button
                        onClick={toggleStatus}
                        className="flex items-center justify-center gap-2 w-full h-12 rounded-xl bg-muted text-foreground font-bold transition-colors hover:bg-muted/80"
                    >
                        {coupon.status === 'active' ? '사용 완료로 변경' : '사용 취소'}
                    </button>
                    <button className="flex items-center justify-center gap-2 w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold transition-opacity hover:opacity-90">
                        <Gift size={20} />
                        <span>선물하기</span>
                    </button>
                </div>
            </footer>
        </div>
    );
}
