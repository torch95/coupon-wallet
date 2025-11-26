"use client";

import Header from "@/components/layout/Header";
import CouponCard from "@/components/coupon/CouponCard";
import { useCoupons } from "@/context/CouponContext";
import { useState } from "react";
import { AlertTriangle, ArrowRight, ChevronRight, LayoutGrid } from "lucide-react";

export default function Home() {
  const { coupons } = useCoupons();
  const [filter, setFilter] = useState<'active' | 'used' | 'expired'>('active');

  // Sort: Imminent expiry first
  const sortedCoupons = [...coupons]
    .filter(c => c.status === filter)
    .sort((a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime());

  // Count imminent coupons (within 7 days)
  const imminentCount = coupons.filter(c => {
    const diffTime = new Date(c.expiryDate).getTime() - new Date().getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return c.status === 'active' && diffDays <= 7 && diffDays >= 0;
  }).length;

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />

      <main className="flex-grow">
        {/* Alert Box */}
        {imminentCount > 0 && filter === 'active' && (
          <div className="p-4 pt-6">
            <div className="flex flex-col gap-4 rounded-xl border border-yellow-300 bg-yellow-50 dark:border-yellow-700 dark:bg-yellow-900/30 p-5">
              <div className="flex flex-col gap-1">
                <p className="text-red-600 dark:text-red-400 text-base font-bold leading-tight flex items-center gap-2">
                  <AlertTriangle size={20} className="fill-current" />
                  {imminentCount}개의 쿠폰이 곧 만료돼요!
                </p>
                <p className="text-gray-700 dark:text-gray-300 text-base font-normal leading-normal">지금 확인하고 사용하세요.</p>
              </div>
              <button className="text-sm font-bold leading-normal tracking-[0.015em] flex gap-2 items-center text-gray-800 dark:text-gray-200">
                자세히 보기
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Widget Banner */}
        <div className="px-4 pt-2 pb-2">
          <button className="w-full flex items-center justify-between gap-4 rounded-xl bg-gray-100 dark:bg-gray-800 p-4 text-left">
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                <LayoutGrid size={18} />
                홈 화면 위젯 설정하기
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">자주 쓰는 쿠폰을 위젯으로 추가해 보세요.</p>
            </div>
            <ChevronRight size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Coupon List Header */}
        <div className="flex items-center justify-between px-5 pb-3 pt-1">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">
            총 보유 쿠폰: {sortedCoupons.length}개
          </p>

          {/* Simple Filter Toggle for MVP */}
          <div className="flex gap-2">
            {(['active', 'used', 'expired'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${filter === status
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                  }`}
              >
                {status === 'active' ? '사용가능' : status === 'used' ? '사용완료' : '만료됨'}
              </button>
            ))}
          </div>
        </div>

        {/* Coupon List */}
        <div className="flex flex-col gap-3 px-4">
          {sortedCoupons.length > 0 ? (
            sortedCoupons.map((coupon) => (
              <CouponCard key={coupon.id} coupon={coupon} />
            ))
          ) : (
            <div className="text-center py-10 text-muted-foreground">
              <p>쿠폰이 없습니다.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
