import { Button } from "@/components/ui/button";
import { ChevronRight, Star } from "lucide-react";
import { categories, services } from "@/data/instasolve";
import React from "react";

const index = () => {
    return (
        <section id="services" className="mx-auto max-w-7xl px-5 py-10">
            <div className="flex items-end justify-between gap-6">
                <div>
                    <p className="mb-2 text-sm font-bold tracking-[0.18em] text-blue-600 uppercase">
                        Popular services
                    </p>
                    {/* <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                        What can we help you solve?
                    </h2> */}
                </div>
                {/* <Button variant="outline" className="sm:flex">
                    View all services <ChevronRight className="ml-1 size-4" />
                </Button> */}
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
                                    <Star className="size-4 fill-amber-400 text-amber-400" />{" "}
                                    {service.rating}
                                </span>
                            </div>
                            {/* <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                                {service.description}
                            </p> */}

                            <div className="mt-5 flex items-center justify-between">
                                <span className="text-sm text-slate-500">
                                    {service.pricingMode === "Fixed"
                                        ? "Starting from"
                                        : "Final price after inspection"}
                                </span>
                                <span className="font-bold text-blue-600">
                                    ৳{service.price.toLocaleString("en-BD")}
                                </span>
                            </div>
                            <div className="flex justify-between  mt-2">
                                <Button variant="outline" className="sm:flex">
                                    View details{" "}
                                    {/* <ChevronRight className="ml-1 size-4" /> */}
                                </Button>
                                <Button variant="default" className="sm:flex">
                                    Book Now{" "}
                                    <ChevronRight className=" size-4" />
                                </Button>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default index;
