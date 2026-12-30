import type { NavItem } from "@/types";
import { ReactNode } from "react";
import AppSidebarLayout from "@/layouts/app/app-sidebar-layout";
import { Menu } from "@/layouts/admin/menu";
import { dashboard } from "@/routes";
import { LayoutGrid } from "lucide-react";

const breadcrumbs: NavItem[] = [
    {
        title: "Dashboard",
        href: "/admin",
        icon: LayoutGrid,
    },
    {
        title: "admin",
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: "admin",
        href: dashboard(),
        icon: LayoutGrid,
    },
];



interface Props {
    children: ReactNode;
    breadcrumbs: NavItem[];
}

const AdminLayout = ({ children }: Props) => {
    return (
        <AppSidebarLayout breadcrumbs={breadcrumbs} mainNavItems={Menu}>
            <div className="md:mx-10 mx-5 mt-7">{children}</div>
        </AppSidebarLayout>
    );
};

export default AdminLayout;
