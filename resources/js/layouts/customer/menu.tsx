import { dashboard } from "@/routes";
import { NavItem } from "@/types";
import { LayoutGrid } from "lucide-react";



export const Menu: NavItem[] = [
    {
        title: "Dashboard",
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: "My Bookings",
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: "Browse Services",
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: "Notification",
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: "Reviews",
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: "Payments",
        href: dashboard(),
        icon: LayoutGrid,
    },
];