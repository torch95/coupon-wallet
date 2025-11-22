"use client";

import Header from "@/components/layout/Header";
import CouponCard from "@/components/coupon/CouponCard";
import { useCoupons } from "@/context/CouponContext";
import { useState } from "react";

export default function Home() {
  const { coupons } = useCoupons();
  const [filter, setFilter] = useState<'active' | 'used' | 'expired'>('active');

  // Sort: Imminent expiry first
  const sortedCoupons = [...coupons]
    .filter(c => c.status === filter)
    .sort((a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime());

  return (
    <div className="container pb-20">
      <Header
        title="My Wallet"
        rightAction={
          <button className="text-sm font-medium text-primary">Filter</button>
        }
      />

      <div className="flex gap-2 my-4 overflow-x-auto pb-2 scrollbar-hide">
        {(['active', 'used', 'expired'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${filter === status
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {sortedCoupons.length > 0 ? (
          sortedCoupons.map((coupon) => (
            <CouponCard key={coupon.id} coupon={coupon} />
          ))
        ) : (
          <div className="text-center py-10 text-muted-foreground">
            <p>No {filter} coupons found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
