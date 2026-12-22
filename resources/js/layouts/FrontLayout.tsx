import React from "react";
// import { navbar } from 'components/frontui/navbar';
import { Link, usePage } from "@inertiajs/react";
import { Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { dashboard, login, register } from "@/routes";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Navbar from "@/components/frontui/navbar";
import Footer from "@/components/frontui/footer";

const FrontLayout = ({ children }: { children: React.ReactNode }) => {
    const { auth } = usePage().props;
    return (
        <div className="min-h-screen bg-white text-slate-950 ">
            <Navbar />

            <main>{children}</main>
            <Footer />
        </div>
    );
};

export default FrontLayout;
