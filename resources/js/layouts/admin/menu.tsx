import { dashboard } from "@/routes";
import { NavItem } from "@/types";
import { LayoutGrid } from "lucide-react";

export const Menu: NavItem[] = [
    {
        title: "Dashboard",
        href: "/admin",
        icon: LayoutGrid,
    },
    {
        title: "Bookings",
        href: "/admin/bookings",
        icon: LayoutGrid,
    },
    {
        title: "customer",
        href: "/admin/customers",
        icon: LayoutGrid,
    },
    {
        title: "provider",
        href: "/admin/providers",
        icon: LayoutGrid,
    },
    {
        title: "Payments",
        href: "/admin/payments",
        icon: LayoutGrid,
    },
    {
        title: "Reviews",
        href: "/admin/reviews",
        icon: LayoutGrid,
    },
    {
        title: "Complaints",
        href: "/admin/complaints",
        icon: LayoutGrid,
    },
];
