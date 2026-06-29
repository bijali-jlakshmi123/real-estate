import { dummyProperties } from "@/constants/dummyProperties";
import PropertyCard from "../properties/PropertyCard";
export default function RecentProperties() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/*header*/}
        <div className="max-w-2xl">
          <div className="relative max-w-3xl">
            <div className="absolute -left-4 top-0 h-20 w-1 rounded-full bg-primary"></div>

            <p className="pl-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Exclusive Listings
            </p>

            <h2 className="pl-4 mt-4 text-5xl font-bold text-black">
              Your Next Home
              <br />
              Starts Here
            </h2>

            <p className="pl-4 mt-5 text-lg text-slate-400">
              Browse luxury residences, investment opportunities, and premium
              commercial spaces across prime locations.
            </p>
          </div>
        </div>
        {/*property grids*/}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3 my-6">
          {dummyProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
