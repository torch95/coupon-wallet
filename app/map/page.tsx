"use client";

import Header from "@/components/layout/Header";
import { MapPin } from "lucide-react";

export default function MapPage() {
    return (
        <div className="container h-screen flex flex-col pb-24">
            <Header title="Nearby Coupons" />

            <div className="flex-1 bg-white/50 backdrop-blur-sm relative overflow-hidden rounded-3xl mt-6 border border-white/40 shadow-lg group">
                {/* Mock Map Background */}
                <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/Map_placeholder.png')] bg-cover bg-center opacity-60 grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" />

                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <p className="text-primary-foreground font-bold bg-primary/90 px-6 py-3 rounded-full backdrop-blur-md shadow-lg animate-bounce">
                        Map View (MVP)
                    </p>
                </div>

                {/* Mock Pins */}
                <div className="absolute top-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center hover:scale-110 transition-transform cursor-pointer">
                    <MapPin className="text-primary fill-primary drop-shadow-md" size={40} />
                    <span className="text-[10px] font-bold bg-white px-2 py-1 rounded-full shadow-md mt-1 text-primary">Starbucks</span>
                </div>

                <div className="absolute bottom-1/3 right-1/4 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center hover:scale-110 transition-transform cursor-pointer">
                    <MapPin className="text-destructive fill-destructive drop-shadow-md" size={40} />
                    <span className="text-[10px] font-bold bg-white px-2 py-1 rounded-full shadow-md mt-1 text-destructive">Baskin Robbins</span>
                </div>
            </div>

            <div className="mt-6 p-6 bg-white/60 backdrop-blur-md rounded-3xl border border-white/40 shadow-sm">
                <h3 className="font-bold mb-4 text-lg">Nearby Stores</h3>
                <ul className="space-y-4 text-sm">
                    <li className="flex justify-between items-center p-3 hover:bg-white/50 rounded-xl transition-colors cursor-pointer">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <MapPin size={16} />
                            </div>
                            <span className="font-medium">Starbucks Gangnam</span>
                        </div>
                        <span className="text-primary font-bold bg-primary/5 px-2 py-1 rounded-lg">120m</span>
                    </li>
                    <li className="flex justify-between items-center p-3 hover:bg-white/50 rounded-xl transition-colors cursor-pointer">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center text-destructive">
                                <MapPin size={16} />
                            </div>
                            <span className="font-medium">Baskin Robbins Yeoksam</span>
                        </div>
                        <span className="text-destructive font-bold bg-destructive/5 px-2 py-1 rounded-lg">350m</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}
