import Image from "next/image";
import Link from "next/link";
import { Property } from "@/types/property";
import { MapPin, BedDouble, Bath, Square } from "lucide-react";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link
      href={`/property/${property.id}`}
      className="group relative h-[420px] lg:h-[480px] w-full overflow-hidden rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 block"
    >
      <div className="w-full h-full relative">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="inset-0 object-cover transition duration-700 group-hover:scale-110"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent transition-opacity duration-500 group-hover:opacity-90"></div>
        
        {/* Top badge */}
        <div className="absolute left-5 top-5 z-20 rounded-full bg-white/20 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md border border-white/20 uppercase tracking-wider shadow-lg">
          {property.status === "rent" ? "For Rent" : "For Sale"}
        </div>
        
        {/* Price badge */}
        <div className="absolute right-5 top-5 z-20 rounded-full bg-primary px-4 py-2 text-sm font-bold text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]">
          {property.status === "rent"
            ? `Rs. ${property.price.toLocaleString()}/mo`
            : `Rs. ${property.price.toLocaleString()}`}
        </div>
        
        {/* Content card */}
        <div className="absolute bottom-5 left-5 right-5 z-20 flex flex-col gap-3">
          
          {/* Property Details */}
          <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl shadow-2xl transition-transform duration-500 group-hover:translate-y-[-5px]">
            <p className="text-white text-2xl font-bold capitalize line-clamp-1">
              {property.title}
            </p>

            <div className="flex items-center gap-2 mt-2">
              <MapPin className="size-4 text-primary" />
              <p className="text-white/80 text-sm font-medium line-clamp-1">{property.location}</p>
            </div>
          </div>

          {/* Features */}
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4 backdrop-blur-md transition-transform duration-500 group-hover:translate-y-[-5px] delay-75">
            <div className="flex items-center justify-between text-sm font-medium text-white/90">
              <div className="flex items-center gap-2">
                <span className="bg-white/10 p-2 rounded-xl text-primary">
                  <BedDouble className="size-4" />
                </span>
                {property.bedrooms} Beds
              </div>

              <div className="flex items-center gap-2">
                <span className="bg-white/10 p-2 rounded-xl text-primary">
                  <Bath className="size-4" />
                </span>
                {property.bathrooms} Baths
              </div>

              <div className="flex items-center gap-2">
                <span className="bg-white/10 p-2 rounded-xl text-primary">
                  <Square className="size-4" />
                </span>
                {property.area} Sqft
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
