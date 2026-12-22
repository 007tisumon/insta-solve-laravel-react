import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    ChevronRight,
    Droplets,
    Hammer,
    Headphones,
    Menu,
    Snowflake,
    Sparkles,
    Star,
    WashingMachine,
    Zap,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { categories, services } from '@/data/instasolve';
import { dashboard, login, register } from '@/routes';
import Navbar from '@/components/frontui/navbar';

const categoryIcons = {
    zap: Zap,
    droplets: Droplets,
    snowflake: Snowflake,
    sparkles: Sparkles,
    hammer: Hammer,
    'washing-machine': WashingMachine,
};

export default function Welcome() {
    const { auth } = usePage().props;
    const [search, setSearch] = useState('');
   
    return (
        <>
            <Head title="instaSolve | Your Problems. Our Professionals. Solved." />
            <div className="min-h-screen bg-white text-slate-950">
                <main>
                    <section className="relative overflow-hidden bg-slate-950">
                        <div
                            className="absolute inset-0 opacity-25"
                            style={{
                                backgroundImage:
                                    'radial-gradient(circle at 20% 20%, #2563eb 0, transparent 28%), radial-gradient(circle at 85% 30%, #6366f1 0, transparent 24%)',
                            }}
                        />
                        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
                            <div>
                                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-sm font-medium text-blue-100">
                                    <CheckCircle2 className="size-4" /> Trusted
                                    home services across Dhaka
                                </div>
                                <h1 className="max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                                    Your problems.
                                    <br />
                                    <span className="text-blue-400">
                                        Our professionals.
                                    </span>
                                    <br />
                                    Solved.
                                </h1>
                                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                                    Book verified professionals for repairs,
                                    cleaning and maintenance across Dhaka. From
                                    confirmation to completion, every step is
                                    managed for you.
                                </p>
                                <div className="mt-8 flex max-w-xl rounded-2xl bg-white p-2 shadow-2xl">
                                    <input
                                        value={search}
                                        onChange={(event) =>
                                            setSearch(event.target.value)
                                        }
                                        placeholder="What service do you need?"
                                        className="min-w-0 flex-1 px-4 outline-none"
                                    />
                                    <a href="#services">
                                        <Button className="h-12 bg-blue-600 px-5 hover:bg-blue-700">
                                            Find a service{' '}
                                            <ArrowRight className="ml-2 size-4" />
                                        </Button>
                                    </a>
                                </div>
                                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
                                    <span className="flex items-center gap-2">
                                        <CheckCircle2 className="size-4 text-blue-400" />{' '}
                                        Verified providers
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <CheckCircle2 className="size-4 text-blue-400" />{' '}
                                        Managed bookings
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <CheckCircle2 className="size-4 text-blue-400" />{' '}
                                        Clear pricing
                                    </span>
                                </div>
                            </div>
                            <div className="relative hidden lg:block">
                                <div className="ml-auto aspect-[4/3] w-[92%] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=88"
                                        alt="Professional home service"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <div className="absolute bottom-6 left-0 w-64 rounded-2xl border border-white/10 bg-white p-4 shadow-2xl">
                                    <div className="flex items-center gap-3">
                                        <div className="flex -space-x-2">
                                            {[47, 68, 44].map((id) => (
                                                <img
                                                    key={id}
                                                    src={`https://i.pravatar.cc/80?img=${id}`}
                                                    alt=""
                                                    className="size-10 rounded-full border-2 border-white"
                                                />
                                            ))}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-1 text-sm font-bold text-slate-900">
                                                <Star className="size-4 fill-amber-400 text-amber-400" />{' '}
                                                4.9
                                            </div>
                                            <div className="text-xs text-slate-500">
                                                from 2,400+ reviews
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section
                        id="services"
                        className="mx-auto max-w-7xl px-5 py-20"
                    >
                        <div className="flex items-end justify-between gap-6">
                            <div>
                                <p className="mb-2 text-sm font-bold tracking-[0.18em] text-blue-600 uppercase">
                                    Popular services
                                </p>
                                <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                                    What can we help you solve?
                                </h2>
                            </div>
                            <Link href='services'
                                
                                className="hidden sm:flex"
                            >
                                View all services{' '}
                                <ChevronRight className="ml-1 size-4" />
                            </Link>
                        </div>
                        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {services.slice(0, 6).map((service) => (
                                <article
                                    key={service.id}
                                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                                >
                                    <div className="aspect-[16/10] overflow-hidden">
                                        <img
                                            src={service.image}
                                            alt={service.name}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="p-5">
                                        <div className="flex items-start justify-between gap-3">
                                            <h3 className="font-bold text-slate-900">
                                                {service.name}
                                            </h3>
                                            <span className="flex items-center gap-1 text-sm font-semibold">
                                                <Star className="size-4 fill-amber-400 text-amber-400" />{' '}
                                                {service.rating}
                                            </span>
                                        </div>
                                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                                            {service.description}
                                        </p>
                                        <div className="mt-5 flex items-center justify-between">
                                            <span className="text-sm text-slate-500">
                                                {service.pricingMode === 'Fixed'
                                                    ? 'Starting from'
                                                    : 'Final price after inspection'}
                                            </span>
                                            <span className="font-bold text-blue-600">
                                                ৳
                                                {service.price.toLocaleString(
                                                    'en-BD',
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section
                        id="about"
                        className="border-y border-slate-200 bg-slate-50 py-20"
                    >
                        <div className="mx-auto max-w-7xl px-5">
                            <div className="grid gap-12 lg:grid-cols-2">
                                <div>
                                    <p className="mb-2 text-sm font-bold tracking-[0.18em] text-blue-600 uppercase">
                                        Our categories
                                    </p>
                                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                        Trusted help for every home need
                                    </h2>
                                </div>
                                <p className="max-w-xl text-lg leading-8 text-slate-600">
                                    Every booking is reviewed by our operations
                                    team and assigned to a suitable, verified
                                    professional across Dhaka.
                                </p>
                            </div>
                            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
                                {categories.map((category) => {
                                    const Icon =
                                        categoryIcons[
                                            category.icon as keyof typeof categoryIcons
                                        ] ?? Sparkles;
                                    return (
                                        <button
                                            key={category.id}
                                            className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-blue-300 hover:shadow-lg"
                                        >
                                            <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                                <Icon className="size-5" />
                                            </span>
                                            <h3 className="mt-4 font-bold">
                                                {category.name}
                                            </h3>
                                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                                {category.description}
                                            </p>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    <section
                        id="how-it-works"
                        className="mx-auto max-w-7xl px-5 py-20"
                    >
                        <div className="text-center">
                            <p className="mb-2 text-sm font-bold tracking-[0.18em] text-blue-600 uppercase">
                                Simple and managed
                            </p>
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                How instaSolve works
                            </h2>
                        </div>
                        <div className="mt-12 grid gap-6 md:grid-cols-4">
                            {[
                                [
                                    '01',
                                    'Choose a service',
                                    'Find the right home service and share your requirements.',
                                ],
                                [
                                    '02',
                                    'Submit your booking',
                                    'Choose your address, date and preferred time.',
                                ],
                                [
                                    '03',
                                    'We confirm & assign',
                                    'Our team reviews the request and assigns a verified provider.',
                                ],
                                [
                                    '04',
                                    'Track & complete',
                                    'Follow progress, receive the service and leave a review.',
                                ],
                            ].map(([number, title, text]) => (
                                <div
                                    key={number}
                                    className="rounded-2xl border border-slate-200 p-6"
                                >
                                    <span className="text-sm font-bold text-blue-600">
                                        {number}
                                    </span>
                                    <h3 className="mt-5 font-bold text-slate-900">
                                        {title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-500">
                                        {text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="bg-blue-600 py-16">
                        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="text-3xl font-bold text-white">
                                    Have a problem at home?
                                </h2>
                                <p className="mt-2 text-blue-100">
                                    Tell us what you need. We’ll take care of
                                    the rest.
                                </p>
                            </div>
                            <Link href={auth.user ? dashboard() : register()}>
                                <Button
                                    size="lg"
                                    className="bg-white text-blue-700 hover:bg-blue-50"
                                >
                                    Book a service{' '}
                                    <ArrowRight className="ml-2 size-4" />
                                </Button>
                            </Link>
                        </div>
                    </section>

                    
                </main>

               
            </div>
        </>
    );
}
