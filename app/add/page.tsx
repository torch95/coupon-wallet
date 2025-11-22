"use client";

import Header from "@/components/layout/Header";
import { useCoupons } from "@/context/CouponContext";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import { Camera, Upload } from "lucide-react";

export default function AddCoupon() {
    const router = useRouter();
    const { addCoupon } = useCoupons();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [formData, setFormData] = useState({
        brand: "",
        name: "",
        barcode: "",
        expiryDate: "",
        category: "Cafe",
    });
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addCoupon({
            ...formData,
            image: imagePreview || undefined,
            category: formData.category,
        });
        router.push("/");
    };

    return (
        <div className="container pb-24">
            <Header title="Add Coupon" />

            <form onSubmit={handleSubmit} className="flex flex-col gap-8 py-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Image Upload */}
                <div
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full aspect-video bg-white/50 backdrop-blur-sm rounded-3xl border-2 border-dashed border-primary/20 flex flex-col items-center justify-center cursor-pointer hover:bg-primary/5 hover:border-primary/50 transition-all duration-300 overflow-hidden relative group shadow-sm"
                >
                    {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                        <div className="flex flex-col items-center gap-3 text-muted-foreground group-hover:text-primary transition-colors">
                            <div className="p-4 bg-white rounded-full shadow-sm group-hover:shadow-md transition-all">
                                <Camera size={32} />
                            </div>
                            <span className="text-sm font-semibold">Tap to Upload Image</span>
                        </div>
                    )}
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handleImageUpload}
                    />
                </div>

                {/* Form Fields */}
                <div className="space-y-5">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-muted-foreground ml-1">Brand</label>
                        <input
                            required
                            type="text"
                            placeholder="e.g. Starbucks"
                            className="w-full p-4 rounded-2xl bg-white/50 border border-transparent focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-sm"
                            value={formData.brand}
                            onChange={e => setFormData({ ...formData, brand: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-muted-foreground ml-1">Item Name</label>
                        <input
                            required
                            type="text"
                            placeholder="e.g. Iced Americano"
                            className="w-full p-4 rounded-2xl bg-white/50 border border-transparent focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-sm"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-muted-foreground ml-1">Barcode Number</label>
                        <input
                            required
                            type="text"
                            placeholder="1234 5678 9012"
                            className="w-full p-4 rounded-2xl bg-white/50 border border-transparent focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-sm font-mono tracking-wider"
                            value={formData.barcode}
                            onChange={e => setFormData({ ...formData, barcode: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-muted-foreground ml-1">Expiry Date</label>
                        <input
                            required
                            type="date"
                            className="w-full p-4 rounded-2xl bg-white/50 border border-transparent focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-sm"
                            value={formData.expiryDate}
                            onChange={e => setFormData({ ...formData, expiryDate: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-muted-foreground ml-1">Category</label>
                        <div className="relative">
                            <select
                                className="w-full p-4 rounded-2xl bg-white/50 border border-transparent focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-sm appearance-none"
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option value="Cafe">Cafe</option>
                                <option value="Convenience Store">Convenience Store</option>
                                <option value="Food">Food</option>
                                <option value="Beauty">Beauty</option>
                                <option value="Other">Other</option>
                            </select>
                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-muted-foreground">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                            </div>
                        </div>
                    </div>
                </div>

                <button type="submit" className="btn btn-primary w-full py-4 text-lg mt-4 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
                    Save Coupon
                </button>
            </form>
        </div>
    );
}
