import { BookingTable } from "@/components/customer/cst-booking";
import { StatCard } from "@/components/customer/state-card";
import { StatusBadge } from "@/components/status-badge";
import { AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    complaints,
    customers,
    payments,
    providers,
    reviews,
} from "@/data/instasolve";
import { dashboard } from "@/routes";
import { NavItem } from "@/types";
import { Avatar } from "@radix-ui/react-avatar";
import {
    CalendarDays,
    CircleDollarSign,
    Download,
    LayoutGrid,
    ShieldCheck,
    Star,
    Users,
} from "lucide-react";
import { useState } from "react";



export default function AdminView() {
    const [activeAdminTab, setActiveAdminTab] = useState("Overview");

    return (
        <div className="space-y-6 ">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-sm text-slate-500">Administration</p>
                    <h1 className="mt-1 text-2xl font-bold">
                        Platform overview
                    </h1>
                </div>
                <Button variant="outline">
                    <Download className="mr-2 size-4" />
                    Export report
                </Button>
            </div>

            <>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        label="Total customers"
                        value="1,284"
                        detail="+8.2% this month"
                        icon={Users}
                    />
                    <StatCard
                        label="Verified providers"
                        value="96"
                        detail="12 pending"
                        icon={ShieldCheck}
                        tone="green"
                    />
                    <StatCard
                        label="Active bookings"
                        value="38"
                        detail="15 need assignment"
                        icon={CalendarDays}
                        tone="purple"
                    />
                    <StatCard
                        label="Recorded revenue"
                        value="৳2.84M"
                        detail="Commission ৳426K"
                        icon={CircleDollarSign}
                        tone="amber"
                    />
                </div>
                <div className="grid gap-6 xl:grid-cols-[1.55fr_.45fr]">
                    <BookingTable compact />
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Booking activity
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex h-52 items-end gap-3 border-b border-l border-slate-200 px-3 pb-1">
                                {[
                                    35, 48, 42, 65, 54, 78, 68, 86, 72, 92, 84,
                                    96,
                                ].map((height, index) => (
                                    <div
                                        key={index}
                                        className="flex-1 rounded-t bg-blue-500/80"
                                        style={{ height: `${height}%` }}
                                        title={`${height} bookings`}
                                    />
                                ))}
                            </div>
                            <div className="mt-3 flex justify-between text-xs text-slate-400">
                                <span>Jan</span>
                                <span>Apr</span>
                                <span>Aug</span>
                                <span>Dec</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </>
        </div>
    );
}
