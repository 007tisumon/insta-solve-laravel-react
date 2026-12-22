import { Link, usePage } from "@inertiajs/react";
import { Menu, Sparkles } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { dashboard, login, register } from "@/routes";
import Logo from "@/components/frontui/logo";

const Navbar = () => {
    const { auth } = usePage().props;
    return (
        <div className="">
            <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
                <div className="mx-auto flex h-18 max-w-7xl items-center px-5">
                    <Link href="/">
                        <Logo />
                    </Link>

                    <nav className="ml-auto hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex">
                        <Link href="/" className="hover:text-blue-600">
                            Home
                        </Link>
                        <Link href="/services" className="hover:text-blue-600">
                            Our Services
                        </Link>
                        {/* <a href="#about" className="hover:text-blue-600">
                            About
                        </a> */}
                        <Link href="/faq" className="hover:text-blue-600">
                            FAQ
                        </Link>
                    </nav>

                    <div className="ml-7 hidden items-center gap-3 lg:flex">
                        {auth.user ? (
                            <Link href={dashboard()}>
                                <Button className="bg-blue-600 hover:bg-blue-700">
                                    Dashboard
                                </Button>
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className="text-sm font-semibold text-slate-700 hover:text-blue-600"
                                >
                                    Log in
                                </Link>
                                <Link href={register()}>
                                    <Button className="bg-blue-600 hover:bg-blue-700">
                                        Get started
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>

                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="ml-auto lg:hidden"
                            >
                                <Menu className="size-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent>
                            <div className="mt-8 grid gap-5 text-base font-medium">
                                <a href="#services">Services</a>
                                <a href="#how-it-works">How it works</a>
                                <a href="#about">About</a>
                                <a href="#faq">FAQ</a>
                                {auth.user ? (
                                    <Link href={dashboard()}>
                                        <Button className="w-full bg-blue-600">
                                            Dashboard
                                        </Button>
                                    </Link>
                                ) : (
                                    <>
                                        <Link href={login()}>
                                            <Button
                                                variant="outline"
                                                className="w-full"
                                            >
                                                Log in
                                            </Button>
                                        </Link>
                                        <Link href={register()}>
                                            <Button className="w-full bg-blue-600">
                                                Get started
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </header>
        </div>
    );
};

export default Navbar;
