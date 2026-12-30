import { Head, usePage } from "@inertiajs/react";
import { useState } from "react";
// import { StatCard } from "@/components/customer/state-card";
import {
    CalendarDays,
    CheckCircle2,
    Clock3,
    MapPin,
    TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { notifications, } from "@/data/instasolve";
import AppLayout from "@/layouts/app-layout";
import { StatCard } from './../../../components/customer/state-card';
import { BookingTable } from "@/components/customer/cst-booking";
const formatBdt = (amount: number) => `৳${amount.toLocaleString("en-BD")}`;

export default function CustomerView() {
    return (
        <>
            <div className="space-y-6 md:mx-10 mx-5 mt-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm text-slate-500">
                            Wednesday, 22 December
                        </p>
                        <h1 className="mt-1 text-2xl font-bold tracking-tight">
                            Welcome back, Nafisa
                        </h1>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        label="Total bookings"
                        value="12"
                        detail="All time"
                        icon={CalendarDays}
                    />
                    <StatCard
                        label="Pending"
                        value="2"
                        detail="Awaiting confirmation"
                        icon={Clock3}
                        tone="amber"
                    />
                    <StatCard
                        label="Active"
                        value="3"
                        detail="In progress or assigned"
                        icon={TrendingUp}
                        tone="purple"
                    />
                    <StatCard
                        label="Completed"
                        value="7"
                        detail="This year"
                        icon={CheckCircle2}
                        tone="green"
                    />
                </div>
                <div className="grid gap-6 grid-cols-[1.55fr_.45fr]">
                    <BookingTable compact />
                    {/* <BookingTable compact /> */}
                    <Card className="border-slate-200/80 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base">
                                Upcoming appointment
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                                <p className="text-sm font-semibold text-blue-900">
                                    AC Deep Servicing
                                </p>
                                <p className="mt-2 flex items-center gap-2 text-sm text-blue-700">
                                    <CalendarDays className="size-4" />
                                    24 Dec 2026 · 09:00 AM
                                </p>
                                <p className="mt-2 flex items-center gap-2 text-sm text-blue-700">
                                    <MapPin className="size-4" />
                                    Uttara, Dhaka
                                </p>
                            </div>
                            <div className="mt-5 space-y-3">
                                {notifications.slice(0, 3).map((item) => (
                                    <div
                                        key={item.id}
                                        className="border-b border-slate-100 pb-3 text-sm"
                                    >
                                        <p className="font-semibold">
                                            {item.title}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {item.message}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
