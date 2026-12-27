import { useMemo, useState } from "react";
import {
    bookings,
    complaints,
    customers,
    notifications,
    payments,
    providers,
    reviews,
    services,
} from "@/data/instasolve";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { MoreHorizontal, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";



export function BookingTable({ compact = false }: { compact?: boolean }) {
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("All");
    const filtered = useMemo(
        () =>
            bookings.filter((booking) => {
                const customer = customers.find(
                    (item) => item.id === booking.customerId,
                );
                const matchesQuery =
                    `${booking.reference} ${customer?.name ?? ""}`
                        .toLowerCase()
                        .includes(query.toLowerCase());
                const matchesStatus =
                    status === "All" || booking.bookingStatus === status;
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
                                        "All",
                                        "Pending",
                                        "Confirmed",
                                        "Accepted",
                                        "In progress",
                                        "Completed",
                                        "Cancelled",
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
                            Showing {Math.min(filtered.length, 12)} of{" "}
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
