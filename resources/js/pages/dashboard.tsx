import { Head, usePage } from '@inertiajs/react';
import {
    CalendarDays,
    CheckCircle2,
    CircleDollarSign,
    Clock3,
    Download,
    LayoutDashboard,
    MapPin,
    MoreHorizontal,
    Search,
    ShieldCheck,
    Star,
    TrendingUp,
    UserRound,
    Users,
    XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { StatusBadge } from '@/components/status-badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    bookings,
    complaints,
    customers,
    notifications,
    payments,
    providers,
    reviews,
    services,
} from '@/data/instasolve';
import type { UserRole } from '@/types/instasolve';

const formatBdt = (amount: number) => `৳${amount.toLocaleString('en-BD')}`;

function StatCard({
    label,
    value,
    detail,
    icon: Icon,
    tone = 'blue',
}: {
    label: string;
    value: string | number;
    detail: string;
    icon: typeof LayoutDashboard;
    tone?: 'blue' | 'green' | 'amber' | 'purple';
}) {
    const tones = {
        blue: 'bg-blue-50 text-blue-600',
        green: 'bg-emerald-50 text-emerald-600',
        amber: 'bg-amber-50 text-amber-600',
        purple: 'bg-violet-50 text-violet-600',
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

function BookingTable({ compact = false }: { compact?: boolean }) {
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('All');
    const filtered = useMemo(
        () =>
            bookings.filter((booking) => {
                const customer = customers.find(
                    (item) => item.id === booking.customerId,
                );
                const matchesQuery =
                    `${booking.reference} ${customer?.name ?? ''}`
                        .toLowerCase()
                        .includes(query.toLowerCase());
                const matchesStatus =
                    status === 'All' || booking.bookingStatus === status;
                return matchesQuery && matchesStatus;
            }),
        [query, status],
    );

    return (
        <Card className="overflow-hidden border-slate-200/80 shadow-sm">
            <CardHeader className="border-b border-slate-100 pb-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <CardTitle className="text-base">Bookings</CardTitle>
                    <div className="flex gap-2">
                        <div className="relative">
                            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
                            <Input
                                value={query}
                                onChange={(event) =>
                                    setQuery(event.target.value)
                                }
                                placeholder="Search bookings"
                                className="w-full pl-9 sm:w-52"
                            />
                        </div>
                        {!compact && (
                            <Select value={status} onValueChange={setStatus}>
                                <SelectTrigger className="w-36">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {[
                                        'All',
                                        'Pending',
                                        'Confirmed',
                                        'Accepted',
                                        'In progress',
                                        'Completed',
                                        'Cancelled',
                                    ].map((item) => (
                                        <SelectItem key={item} value={item}>
                                            {item}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-slate-100 bg-slate-50/70 text-xs tracking-wide text-slate-500 uppercase">
                            <tr>
                                <th className="px-5 py-3 font-semibold">
                                    Booking
                                </th>
                                <th className="px-5 py-3 font-semibold">
                                    Customer
                                </th>
                                <th className="px-5 py-3 font-semibold">
                                    Service
                                </th>
                                <th className="px-5 py-3 font-semibold">
                                    Schedule
                                </th>
                                <th className="px-5 py-3 font-semibold">
                                    Status
                                </th>
                                <th className="px-5 py-3 font-semibold">
                                    Payment
                                </th>
                                <th className="px-5 py-3" />
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filtered
                                .slice(0, compact ? 5 : 12)
                                .map((booking) => {
                                    const customer = customers.find(
                                        (item) =>
                                            item.id === booking.customerId,
                                    );
                                    const service = services.find(
                                        (item) => item.id === booking.serviceId,
                                    );
                                    return (
                                        <tr
                                            key={booking.id}
                                            className="hover:bg-slate-50/60"
                                        >
                                            <td className="px-5 py-4 font-semibold whitespace-nowrap text-slate-800">
                                                {booking.reference}
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap">
                                                {customer?.name}
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap text-slate-600">
                                                {service?.name}
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap">
                                                <span className="block text-slate-800">
                                                    {booking.scheduledDate}
                                                </span>
                                                <span className="text-xs text-slate-500">
                                                    {booking.scheduledTime}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap">
                                                <StatusBadge
                                                    status={
                                                        booking.bookingStatus
                                                    }
                                                />
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap">
                                                <StatusBadge
                                                    status={
                                                        booking.paymentStatus
                                                    }
                                                />
                                            </td>
                                            <td className="px-5 py-4">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                >
                                                    <MoreHorizontal className="size-4" />
                                                </Button>
                                            </td>
                                        </tr>
                                    );
                                })}
                        </tbody>
                    </table>
                </div>
                {!compact && (
                    <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
                        <span>
                            Showing {Math.min(filtered.length, 12)} of{' '}
                            {filtered.length} bookings
                        </span>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" disabled>
                                Previous
                            </Button>
                            <Button variant="outline" size="sm">
                                Next
                            </Button>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

function CustomerView() {
    const [activeTab, setActiveTab] = useState('Overview');
    const [submitted, setSubmitted] = useState(false);
    const tabs = [
        'Overview',
        'Browse',
        'My bookings',
        'Addresses',
        'Payments',
        'Reviews',
        'Notifications',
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
                        <BookingTable compact />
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

function ProviderView() {
    const [assignmentStatus, setAssignmentStatus] = useState<
        'Pending' | 'Accepted' | 'Declined'
    >('Pending');
    const [progress, setProgress] = useState(52);

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-sm text-slate-500">Provider workspace</p>
                    <h1 className="mt-1 text-2xl font-bold">
                        Good morning, Rakib
                    </h1>
                </div>
                <Button variant="outline">
                    <CalendarDays className="mr-2 size-4" />
                    Manage availability
                </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    label="Assigned jobs"
                    value="18"
                    detail="This month"
                    icon={CalendarDays}
                />
                <StatCard
                    label="Pending assignments"
                    value="3"
                    detail="Need a response"
                    icon={Clock3}
                    tone="amber"
                />
                <StatCard
                    label="Active jobs"
                    value="2"
                    detail="Scheduled today"
                    icon={TrendingUp}
                    tone="purple"
                />
                <StatCard
                    label="Monthly earnings"
                    value="৳42,500"
                    detail="+12.4% this month"
                    icon={CircleDollarSign}
                    tone="green"
                />
            </div>
            <div className="grid gap-6 xl:grid-cols-[1.1fr_.9fr]">
                <Card className="border-slate-200/80 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-base">
                            New assignment
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-xl border border-slate-200 p-5">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                    <p className="text-lg font-bold">
                                        Electric Wiring & Repair
                                    </p>
                                    <p className="mt-1 text-sm text-slate-500">
                                        IS-26012201 · 22 Dec · 10:30 AM
                                    </p>
                                </div>
                                <StatusBadge
                                    status={
                                        assignmentStatus === 'Pending'
                                            ? 'Pending'
                                            : assignmentStatus === 'Accepted'
                                              ? 'Accepted'
                                              : 'Rejected'
                                    }
                                />
                            </div>
                            <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                                <p className="flex items-center gap-2 text-slate-600">
                                    <UserRound className="size-4" />
                                    Nafisa Rahman
                                </p>
                                <p className="flex items-center gap-2 text-slate-600">
                                    <MapPin className="size-4" />
                                    Mirpur 10, Dhaka
                                </p>
                            </div>
                            <p className="mt-4 text-sm leading-6 text-slate-600">
                                Fan noise and one switch is not working.
                            </p>
                            <div className="mt-5 flex gap-3">
                                {assignmentStatus === 'Pending' ? (
                                    <>
                                        <Button
                                            onClick={() =>
                                                setAssignmentStatus('Accepted')
                                            }
                                            className="bg-emerald-600 hover:bg-emerald-700"
                                        >
                                            <CheckCircle2 className="mr-2 size-4" />
                                            Accept
                                        </Button>
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    className="text-red-600"
                                                >
                                                    <XCircle className="mr-2 size-4" />
                                                    Decline
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>
                                                        Decline assignment
                                                    </DialogTitle>
                                                    <DialogDescription>
                                                        Share a reason for
                                                        declining this
                                                        assignment.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <textarea
                                                    className="min-h-24 rounded-md border px-3 py-2 text-sm"
                                                    placeholder="Reason..."
                                                />
                                                <DialogFooter>
                                                    <Button variant="outline">
                                                        Cancel
                                                    </Button>
                                                    <Button
                                                        onClick={() =>
                                                            setAssignmentStatus(
                                                                'Declined',
                                                            )
                                                        }
                                                        variant="destructive"
                                                    >
                                                        Confirm decline
                                                    </Button>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>
                                    </>
                                ) : (
                                    <p className="text-sm font-medium text-slate-600">
                                        Assignment status updated locally:{' '}
                                        {assignmentStatus}
                                    </p>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-slate-200/80 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-base">
                            Job progress
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[
                                'Confirmed',
                                'Provider assigned',
                                'Accepted',
                                'On the way',
                                'In progress',
                                'Completed',
                                'Closed',
                            ].map((step, index) => (
                                <div
                                    key={step}
                                    className="flex items-center gap-3 text-sm"
                                >
                                    <span
                                        className={`flex size-7 items-center justify-center rounded-full ${index < 5 ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-400'}`}
                                    >
                                        {index < 5 ? (
                                            <CheckCircle2 className="size-4" />
                                        ) : (
                                            index + 1
                                        )}
                                    </span>
                                    <span
                                        className={
                                            index < 5
                                                ? 'font-medium text-slate-800'
                                                : 'text-slate-400'
                                        }
                                    >
                                        {step}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-5">
                            <div className="mb-2 flex justify-between text-xs text-slate-500">
                                <span>Progress</span>
                                <span>{progress}%</span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                <div
                                    className="h-full rounded-full bg-blue-600"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <Button
                                onClick={() =>
                                    setProgress((value) =>
                                        Math.min(value + 10, 100),
                                    )
                                }
                                variant="outline"
                                size="sm"
                                className="mt-4 w-full"
                            >
                                Update progress locally
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function AdminView() {
    const [activeAdminTab, setActiveAdminTab] = useState('Overview');
    const tabs = [
        'Overview',
        'Bookings',
        'Customers',
        'Providers',
        'Payments',
        'Reviews',
        'Complaints',
    ];
    const [, setVerification] = useState<'Pending' | 'Verified' | 'Rejected'>(
        'Pending',
    );

    return (
        <div className="space-y-6">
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
            <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-px">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveAdminTab(tab)}
                        className={`border-b-2 px-3 py-3 text-sm font-medium whitespace-nowrap ${activeAdminTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeAdminTab === 'Bookings' ? (
                <BookingTable />
            ) : activeAdminTab === 'Providers' ? (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {providers.map((provider) => (
                        <Card key={provider.id} className="shadow-sm">
                            <CardContent className="p-5">
                                <div className="flex items-start gap-4">
                                    <Avatar className="size-14">
                                        <AvatarImage src={provider.avatar} />
                                        <AvatarFallback>
                                            {provider.name.slice(0, 2)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex justify-between gap-2">
                                            <h3 className="font-bold">
                                                {provider.name}
                                            </h3>
                                            <StatusBadge
                                                status={
                                                    provider.verificationStatus
                                                }
                                            />
                                        </div>
                                        <p className="mt-1 text-sm text-slate-500">
                                            {provider.professionalTitle}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {provider.skills
                                        .slice(0, 3)
                                        .map((skill) => (
                                            <span
                                                key={skill}
                                                className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                </div>
                                <div className="mt-4 flex items-center justify-between text-sm">
                                    <span className="flex items-center gap-1">
                                        <Star className="size-4 fill-amber-400 text-amber-400" />
                                        {provider.rating}
                                    </span>
                                    <span className="text-slate-500">
                                        {provider.experienceYears} years
                                        experience
                                    </span>
                                </div>
                                {provider.verificationStatus === 'Pending' && (
                                    <div className="mt-4 flex gap-2">
                                        <Button
                                            size="sm"
                                            onClick={() =>
                                                setVerification('Verified')
                                            }
                                            className="bg-emerald-600"
                                        >
                                            Approve
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() =>
                                                setVerification('Rejected')
                                            }
                                            className="text-red-600"
                                        >
                                            Reject
                                        </Button>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : activeAdminTab === 'Payments' ? (
                <Card className="overflow-hidden">
                    <CardHeader>
                        <CardTitle className="text-base">
                            Payment records
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                                    <tr>
                                        <th className="px-5 py-3">Booking</th>
                                        <th className="px-5 py-3">Customer</th>
                                        <th className="px-5 py-3">Provider</th>
                                        <th className="px-5 py-3">Method</th>
                                        <th className="px-5 py-3">
                                            Service charge
                                        </th>
                                        <th className="px-5 py-3">
                                            Commission
                                        </th>
                                        <th className="px-5 py-3">
                                            Provider payout
                                        </th>
                                        <th className="px-5 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {payments.map((payment) => (
                                        <tr key={payment.id}>
                                            <td className="px-5 py-4 font-semibold">
                                                IS-260122
                                                {String(
                                                    payment.bookingId,
                                                ).padStart(2, '0')}
                                            </td>
                                            <td className="px-5 py-4">
                                                {payment.customerName}
                                            </td>
                                            <td className="px-5 py-4">
                                                {payment.providerName}
                                            </td>
                                            <td className="px-5 py-4">
                                                {payment.method}
                                            </td>
                                            <td className="px-5 py-4">
                                                {formatBdt(payment.amount)}
                                            </td>
                                            <td className="px-5 py-4">
                                                {formatBdt(payment.commission)}
                                            </td>
                                            <td className="px-5 py-4 font-medium">
                                                {formatBdt(
                                                    payment.providerPayout,
                                                )}
                                            </td>
                                            <td className="px-5 py-4">
                                                <StatusBadge
                                                    status={payment.status}
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            ) : activeAdminTab === 'Reviews' ? (
                <div className="grid gap-4 md:grid-cols-2">
                    {reviews.map((review) => (
                        <Card key={review.id}>
                            <CardContent className="p-5">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-bold">
                                            {review.customerName}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {review.serviceName}
                                        </p>
                                    </div>
                                    <span className="flex items-center gap-1 text-sm font-bold">
                                        <Star className="size-4 fill-amber-400 text-amber-400" />
                                        {review.rating}.0
                                    </span>
                                </div>
                                <p className="mt-4 text-sm leading-6 text-slate-600">
                                    {review.comment}
                                </p>
                                <p className="mt-3 text-xs text-slate-400">
                                    Provider: {review.providerName} ·{' '}
                                    {review.createdAt}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : activeAdminTab === 'Complaints' ? (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Complaints</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="divide-y">
                            {complaints.map((complaint) => (
                                <div
                                    key={complaint.id}
                                    className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div>
                                        <p className="font-semibold">
                                            {complaint.subject}
                                        </p>
                                        <p className="mt-1 text-sm text-slate-500">
                                            {complaint.bookingReference} ·{' '}
                                            {complaint.customerName}
                                        </p>
                                    </div>
                                    <StatusBadge status={complaint.status} />
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            ) : activeAdminTab === 'Customers' ? (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">
                            Customer management
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="divide-y">
                            {customers.map((customer) => (
                                <div
                                    key={customer.id}
                                    className="flex items-center gap-4 px-5 py-4"
                                >
                                    <Avatar>
                                        <AvatarImage src={customer.avatar} />
                                        <AvatarFallback>
                                            {customer.name.slice(0, 2)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="min-w-0 flex-1">
                                        <p className="font-semibold">
                                            {customer.name}
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            {customer.email} · {customer.phone}
                                        </p>
                                    </div>
                                    <StatusBadge status="Verified" />
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            ) : (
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
                                        35, 48, 42, 65, 54, 78, 68, 86, 72, 92,
                                        84, 96,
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
            )}
        </div>
    );
}

export default function Dashboard() {
    const { auth } = usePage().props;
    const [role, setRole] = useState<UserRole>('customer');

    return (
        <>
            <Head title="Dashboard" />
            <div className="mx-auto max-w-[1600px] p-4 md:p-6">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                        <Avatar className="size-9">
                            <AvatarImage src={auth.user?.avatar} />
                            <AvatarFallback>
                                {auth.user?.name?.slice(0, 2) ?? 'IS'}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="text-xs text-slate-500">
                                Frontend demo role
                            </p>
                            <p className="text-sm font-semibold">
                                {auth.user?.name ?? 'InstaSolve User'}
                            </p>
                        </div>
                    </div>
                    <div className="flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
                        {(
                            [
                                'customer',
                                'provider',
                                'administrator',
                            ] as UserRole[]
                        ).map((item) => (
                            <button
                                key={item}
                                onClick={() => setRole(item)}
                                className={`rounded-lg px-3 py-2 text-xs font-semibold capitalize sm:text-sm ${role === item ? 'bg-slate-950 text-white' : 'text-slate-500 hover:text-slate-900'}`}
                            >
                                {item === 'administrator' ? 'Admin' : item}
                            </button>
                        ))}
                    </div>
                </div>
                {role === 'customer' && <CustomerView />}
                {role === 'provider' && <ProviderView />}
                {role === 'administrator' && <AdminView />}
            </div>
        </>
    );
}
