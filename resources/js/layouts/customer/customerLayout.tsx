import { CustomerSidebarLayout } from "@/layouts/app/customer/customer-sidebar-layout";
import type { BreadcrumbItem } from "@/types";

interface Props {
    breadcrumbs?: BreadcrumbItem[];
    children: React.ReactNode;
}

const CustomerLayout = ({ breadcrumbs = [], children }: Props) => {
    return (
        <CustomerSidebarLayout breadcrumbs={breadcrumbs}>
            {children}
        </CustomerSidebarLayout>
    );
};

export default CustomerLayout;
