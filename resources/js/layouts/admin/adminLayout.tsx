import type { NavItem } from "@/types";
import { ReactNode } from "react";
import AppSidebarLayout from "@/layouts/app/app-sidebar-layout";
import { Menu } from "@/layouts/admin/menu";
import { usePage } from "@inertiajs/react";
import { breadcrumbMap } from "./breadcrumbs";

interface Props {
    children: ReactNode;
    breadcrumbs: NavItem[];
}

const AdminLayout = ({ children }: Props) => {
    const { component } = usePage();
    //  console.log('conponent',component)
    const breadcrumbs = breadcrumbMap[component] ?? [];
    return (
        <AppSidebarLayout breadcrumbs={breadcrumbs} mainNavItems={Menu}>
            <div className=" mx-3 mt-7">{children}</div>
        </AppSidebarLayout>
    );
};

export default AdminLayout;
