"use client";

import Header from "@/components/layout/Header";
import { User, Settings, Bell, CreditCard, LogOut } from "lucide-react";

export default function ProfilePage() {
    return (
        <div className="container pb-24">
            <Header title="My Profile" />

            <div className="flex flex-col items-center py-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="w-28 h-28 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full flex items-center justify-center mb-6 shadow-xl border-4 border-white relative">
                    <User size={48} className="text-primary" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 rounded-full border-4 border-white" />
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight">User Name</h2>
                <p className="text-muted-foreground font-medium">user@example.com</p>
            </div>

            <div className="space-y-6">
                <div className="card space-y-2 border-0 shadow-lg bg-white/70">
                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 px-2">Settings</h3>

                    <button className="w-full flex items-center gap-4 p-4 hover:bg-primary/5 rounded-2xl transition-all group">
                        <div className="p-2 bg-primary/10 rounded-xl text-primary group-hover:scale-110 transition-transform">
                            <Bell size={20} />
                        </div>
                        <span className="flex-1 text-left font-medium">Notifications</span>
                        <div className="text-muted-foreground/30 group-hover:text-primary/50">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                        </div>
                    </button>

                    <button className="w-full flex items-center gap-4 p-4 hover:bg-primary/5 rounded-2xl transition-all group">
                        <div className="p-2 bg-primary/10 rounded-xl text-primary group-hover:scale-110 transition-transform">
                            <Settings size={20} />
                        </div>
                        <span className="flex-1 text-left font-medium">App Settings</span>
                        <div className="text-muted-foreground/30 group-hover:text-primary/50">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                        </div>
                    </button>
                </div>

                <div className="card space-y-2 border-0 shadow-lg bg-white/70">
                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 px-2">Account</h3>

                    <button className="w-full flex items-center gap-4 p-4 hover:bg-destructive/5 rounded-2xl transition-all group text-destructive">
                        <div className="p-2 bg-destructive/10 rounded-xl group-hover:scale-110 transition-transform">
                            <LogOut size={20} />
                        </div>
                        <span className="flex-1 text-left font-medium">Log Out</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
