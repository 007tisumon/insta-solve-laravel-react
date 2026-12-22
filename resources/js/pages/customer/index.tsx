import { Head, usePage } from "@inertiajs/react";
import {
    CalendarDays,
    CheckCircle2,

    Clock3,
 
    LayoutDashboard,
 
    MapPin,
 
    Star,
    TrendingUp,

} from "lucide-react";
import {  useState } from "react";


import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {

    notifications,
   
    services,
} from "@/data/instasolve";

const formatBdt = (amount: number) => `৳${amount.toLocaleString('en-BD')}`;

function StatCard({
    label,
    value,
    detail,
    icon: Icon,
    tone = "blue",
}: {
    label: string;
    value: string | number;
    detail: string;
    icon: typeof LayoutDashboard;
    tone?: "blue" | "green" | "amber" | "purple";
}) {
    const tones = {
        blue: "bg-blue-50 text-blue-600",
        green: "bg-emerald-50 text-emerald-600",
        amber: "bg-amber-50 text-amber-600",
        purple: "bg-violet-50 text-violet-600",
    };
    return (
        <Card className="border-slate-200/80 shadow-sm">
            <CardContent className="p-5">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500">
                            {label}
                        </p>
                        <p className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                            {value}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">{detail}</p>
                    </div>
                    <span
                        className={`flex size-10 items-center justify-center rounded-xl ${tones[tone]}`}
                    >
                        <Icon className="size-5" />
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
export default function CustomerView() {
    const [activeTab, setActiveTab] = useState("Overview");
    const [submitted, setSubmitted] = useState(false);
    const tabs = [
        "Overview",
        "Browse",
        "My bookings",
        "Addresses",
        "Payments",
        "Reviews",
        "Notifications",
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-sm text-slate-500">
                        Wednesday, 22 December
                    </p>
                    <h1 className="mt-1 text-2xl font-bold tracking-tight">
                        Welcome back, Nafisa
                    </h1>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="bg-blue-600 hover:bg-blue-700">
                            Book a service
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
                        <DialogHeader>
                            <DialogTitle>Book a service</DialogTitle>
                            <DialogDescription>
                                Share your service requirements. The admin team
                                will confirm and assign a provider.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label>Service</Label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a service" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {services.map((service) => (
                                            <SelectItem
                                                key={service.id}
                                                value={String(service.id)}
                                            >
                                                {service.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label>Dhaka area</Label>
                                    <Select>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select area" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {[
                                                "Mirpur",
                                                "Uttara",
                                                "Dhanmondi",
                                                "Mohammadpur",
                                                "Badda",
                                                "Gulshan",
                                                "Banani",
                                                "Bashundhara",
                                                "Rampura",
                                                "Motijheel",
                                            ].map((area) => (
                                                <SelectItem
                                                    key={area}
                                                    value={area}
                                                >
                                                    {area}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid gap-2">
                                    <Label>Address</Label>
                                    <Input placeholder="House, road and details" />
                                </div>
                            </div>
                            <div className="grid gap-2 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label>Preferred date</Label>
                                    <Input type="date" />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Preferred time</Label>
                                    <Select>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select time" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {[
                                                "09:00 AM",
                                                "11:00 AM",
                                                "02:00 PM",
                                                "04:30 PM",
                                            ].map((time) => (
                                                <SelectItem
                                                    key={time}
                                                    value={time}
                                                >
                                                    {time}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label>Additional instructions</Label>
                                <textarea
                                    className="min-h-24 rounded-md border border-input bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                                    placeholder="Describe the issue..."
                                />
                            </div>
                            <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm">
                                <p className="font-semibold text-blue-900">
                                    Booking summary
                                </p>
                                <p className="mt-1 text-blue-700">
                                    Inspection-based services require a final
                                    quotation after provider assessment.
                                </p>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline">Cancel</Button>
                            <Button
                                onClick={() => setSubmitted(true)}
                                className="bg-blue-600 hover:bg-blue-700"
                            >
                                Submit booking
                            </Button>
                        </DialogFooter>
                        {submitted && (
                            <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
                                Booking submitted successfully. Our team will
                                review it shortly.
                            </p>
                        )}
                    </DialogContent>
                </Dialog>
            </div>

            <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-px">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`border-b-2 px-3 py-3 text-sm font-medium whitespace-nowrap ${activeTab === tab ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-800"}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === "Browse" ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {services.map((service) => (
                        <Card key={service.id} className="overflow-hidden pt-0">
                            <img
                                src={service.image}
                                alt={service.name}
                                className="aspect-[16/9] w-full object-cover"
                            />
                            <CardContent className="p-5">
                                <div className="flex items-start justify-between">
                                    <h3 className="font-bold">
                                        {service.name}
                                    </h3>
                                    <span className="flex items-center gap-1 text-sm">
                                        <Star className="size-4 fill-amber-400 text-amber-400" />
                                        {service.rating}
                                    </span>
                                </div>
                                <p className="mt-2 text-sm text-slate-500">
                                    {service.description}
                                </p>
                                <div className="mt-4 flex items-center justify-between">
                                    <span className="text-sm font-medium text-blue-600">
                                        {formatBdt(service.price)}
                                        {service.pricingMode === "Fixed"
                                            ? ""
                                            : " estimated"}
                                    </span>
                                    <Button size="sm" variant="outline">
                                        View details
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <>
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
                    <div className="grid gap-6 xl:grid-cols-[1.55fr_.45fr]">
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
                </>
            )}
        </div>
    );
}
