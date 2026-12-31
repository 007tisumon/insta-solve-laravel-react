import type { BreadcrumbItem, NavItem } from "@/types";
import { dashboard } from "@/routes";
import { LayoutGrid} from "lucide-react";
import { ReactNode } from "react";
import AppSidebarLayout from "@/layouts/app/app-sidebar-layout";
import { Menu } from "./menu";


const breadcrumbs: NavItem[] = [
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

];

interface Props {
    children: ReactNode
}

const CustomerLayout = ({ children }: Props) => {
    return (
        <AppSidebarLayout breadcrumbs={breadcrumbs} mainNavItems={Menu}>
            <div className=" mx-3 mt-7">{children}</div>
        </AppSidebarLayout>
    );
};

export default CustomerLayout;
