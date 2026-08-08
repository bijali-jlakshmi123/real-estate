import { dummyProperties } from "@/constants/dummyProperties";
import PropertyCard from "../properties/PropertyCard";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function RecentProperties() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-indigo-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl relative">
            <div className="absolute -left-4 top-0 h-20 w-1.5 rounded-full bg-gradient-to-b from-primary to-indigo-400 shadow-[0_0_15px_rgba(79,70,229,0.5)]"></div>

            <p className="pl-6 text-sm font-bold uppercase tracking-[0.3em] text-primary">
              Exclusive Listings
            </p>

            <h2 className="pl-6 mt-4 text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Your Next Home
              <br />
              Starts Here
            </h2>

            <p className="pl-6 mt-5 text-lg text-slate-600 max-w-xl">
              Browse luxury residences, investment opportunities, and premium
              commercial spaces across prime locations.
            </p>
          </div>
          
          <div className="hidden md:block">
            <Link href="/properties" className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-white text-slate-900 font-semibold shadow-xl border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
              View All Properties
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Property Grids */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {dummyProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
            <Link href="/properties" className="inline-flex items-center justify-center gap-2 px-8 py-3 w-full rounded-full bg-white text-slate-900 font-semibold shadow-xl border border-slate-100 active:scale-95 transition-all">
              View All Properties
              <ArrowRight className="size-4" />
            </Link>
        </div>
      </div>
    </section>
  );
}
