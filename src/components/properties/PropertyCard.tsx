import Image from "next/image";
import Link from "next/link";
import { Property } from "@/types/property";
import { MapPin } from "lucide-react";
interface PropertyCardProps {
  property: Property;
}
export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link
      href={`/property/${property.id}`}
      className="group-relative h-125 overflow-hidden rounded-4xl"
    >
      <div className="w-full h-full relative">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="inset-0 object-cover transition duration-700 group-hover:scale-110"
        ></Image>
        {/*dark overlay*/}
        <div className="absolute inset-0 bg-linear-to-t from-black/90 vis-black/20 to-transparent"></div>
        {/*top badge*/}
        <div className="absolute left-5 top-5 z-20 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-primary">
          {property.status === "rent" ? "For Rent" : "For Sale"}
        </div>
        {/*price badge*/}
        <div className="absolute right-5 top-5 z-20 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-primary">
          {property.status === "rent"
            ? `Rs. ${property.price}/month`
            : `Rs.${property.price}/month`}
        </div>
        {/*content card*/}
        {/* Property Details */}
        <div className="absolute bottom-28 left-5 right-5 z-20">
          <div className="rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur-2xl">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-white text-2xl font-bold capitalize">
                  {property.title}
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <MapPin className="size-5 text-primary" />
                  <p className="text-white/70">{property.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="absolute bottom-5 left-5 right-5 z-20">
          <div className="rounded-3xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between text-sm text-white">
              <div className="flex items-center gap-2">
                <span className="bg-primary/80 p-2 rounded-2xl">
                  {/* Bed Icon */}
                </span>
                {property.bedrooms} Beds
              </div>

              <div className="flex items-center gap-2">
                <span className="bg-primary/80 p-2 rounded-2xl">
                  {/* Bath Icon */}
                </span>
                {property.bathrooms} Baths
              </div>

              <div className="flex items-center gap-2">
                <span className="bg-primary/80 p-2 rounded-2xl">
                  {/* Area Icon */}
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
