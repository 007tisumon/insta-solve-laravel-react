import { dashboard } from "@/routes";
import { NavItem } from "@/types";
import { LayoutGrid } from "lucide-react";

export const breadcrumbMap: Record<string, NavItem[]> = {
    "admin/pages/index": [
        { title: "Dashboard", href: dashboard(), icon: LayoutGrid },
    ],
    "admin/pages/bookings": [
        { title: "Dashboard", href: dashboard(), icon: LayoutGrid },
        { title: "My Bookings", href: dashboard(), icon: LayoutGrid },
    ],
    "admin/pages/customer": [
        { title: "Dashboard", href: dashboard(), icon: LayoutGrid },
        { title: "customers", href: dashboard(), icon: LayoutGrid },
    ],
};
