"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type CouponStatus = "active" | "used" | "expired";

export interface Coupon {
    id: string;
    brand: string;
    name: string;
    barcode: string;
    expiryDate: string;
    image?: string;
    status: CouponStatus;
    category: string;
}

interface CouponContextType {
    coupons: Coupon[];
    addCoupon: (coupon: Omit<Coupon, "id" | "status">) => void;
    updateCoupon: (id: string, updates: Partial<Coupon>) => void;
    deleteCoupon: (id: string) => void;
}

const CouponContext = createContext<CouponContextType | undefined>(undefined);

export function CouponProvider({ children }: { children: React.ReactNode }) {
    const [coupons, setCoupons] = useState<Coupon[]>([]);

    // Load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem("coupons");
        if (saved) {
            try {
                setCoupons(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse coupons", e);
            }
        } else {
            // Seed with some mock data for demo
            const mockData: Coupon[] = [
                {
                    id: "1",
                    brand: "Starbucks",
                    name: "Iced Americano T",
                    barcode: "123456789012",
                    expiryDate: new Date(Date.now() + 86400000 * 3).toISOString(), // 3 days left
                    status: "active",
                    category: "Cafe",
                },
                {
                    id: "2",
                    brand: "Baskin Robbins",
                    name: "Single Regular",
                    barcode: "987654321098",
                    expiryDate: new Date(Date.now() + 86400000 * 10).toISOString(), // 10 days left
                    status: "active",
                    category: "Ice Cream",
                },
            ];
            setCoupons(mockData);
        }
    }, []);

    // Save to localStorage on change
    useEffect(() => {
        if (coupons.length > 0) {
            localStorage.setItem("coupons", JSON.stringify(coupons));
        }
    }, [coupons]);

    const addCoupon = (couponData: Omit<Coupon, "id" | "status">) => {
        const newCoupon: Coupon = {
            ...couponData,
            id: Math.random().toString(36).substr(2, 9),
            status: "active",
        };
        setCoupons((prev) => [newCoupon, ...prev]);
    };

    const updateCoupon = (id: string, updates: Partial<Coupon>) => {
        setCoupons((prev) =>
            prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
        );
    };

    const deleteCoupon = (id: string) => {
        setCoupons((prev) => prev.filter((c) => c.id !== id));
    };

    return (
        <CouponContext.Provider value={{ coupons, addCoupon, updateCoupon, deleteCoupon }}>
            {children}
        </CouponContext.Provider>
    );
}

export function useCoupons() {
    const context = useContext(CouponContext);
    if (context === undefined) {
        throw new Error("useCoupons must be used within a CouponProvider");
    }
    return context;
}
