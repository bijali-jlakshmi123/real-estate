import FrontendLayout from "@/components/layouts/FrontendLayout";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/general/Footer";
import { dummyProperties } from "@/constants/dummyProperties";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { 
  MapPin, 
  Bed, 
  Bath, 
  Maximize, 
  CheckCircle2, 
  ArrowLeft, 
  Calendar, 
  User, 
  Phone, 
  Mail 
} from "lucide-react";

interface PropertyPageProps {
  params: Promise<{
    propertyId: string;
  }>;
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { propertyId } = await params;
  
  // Find property by ID
  const property = dummyProperties.find((p) => p.id === propertyId);

  // If property not found, display a beautiful 404 page
  if (!property) {
    return (
      <FrontendLayout>
        <Navbar />
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white px-6 py-24">
          <div className="text-center max-w-md">
            <h1 className="text-6xl font-bold text-primary">404</h1>
            <h2 className="mt-4 text-2xl font-semibold">Property Not Found</h2>
            <p className="mt-2 text-slate-400">
              The property you are looking for does not exist or has been removed from our listings.
            </p>
            <div className="mt-8">
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3.5 font-semibold text-white hover:bg-primary/95 transition-all"
              >
                <ArrowLeft className="size-5" />
                Back to Home
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </FrontendLayout>
    );
  }

  // List of modern amenities
  const amenities = [
    "High-speed Wi-Fi",
    "Private Swimming Pool",
    "24/7 Gate Security",
    "Dedicated Car Parking",
    "Modern Fitted Kitchen",
    "Central Air Conditioning",
    "Fully-equipped Gym",
    "Spacious Balcony",
    "Landscaped Garden"
  ];

  return (
    <FrontendLayout>
      <Navbar />

      <main className="min-h-screen bg-background text-text">
        {/* Hero Section */}
        <section className="relative h-[65vh] min-h-[450px] w-full overflow-hidden bg-slate-900">
          <Image
            src={property.image}
            alt={property.title}
            fill
            priority
            className="object-cover object-center"
          />
          {/* Dark overlays for readability */}
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/30" />

          {/* Hero Content */}
          <div className="absolute bottom-0 left-0 right-0 z-10 pb-12 pt-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
              {/* Back Button */}
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 text-sm font-medium transition duration-200"
              >
                <ArrowLeft className="size-4" />
                <span>Back to Listings</span>
              </Link>

              {/* Status and Type Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                  {property.status === "For rent" || property.status === "rent" ? "For Rent" : "For Sale"}
                </span>
                <span className="rounded-full bg-white/20 backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                  {property.type}
                </span>
              </div>

              {/* Title */}
              <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
                {property.title}
              </h1>

              {/* Location */}
              <div className="mt-4 flex items-center gap-2 text-white/80">
                <MapPin className="size-5 text-primary" />
                <span className="text-base md:text-lg">{property.location}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
              
              {/* Left Column: Details */}
              <div className="lg:col-span-2 space-y-10">
                
                {/* Property Stats Bar */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-2xl border border-black/5 bg-card p-5 text-center shadow-xs">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Price</p>
                    <p className="mt-2 text-lg font-bold text-primary">
                      Rs. {property.price.toLocaleString()}
                      {property.status === "For rent" || property.status === "rent" ? "/mo" : ""}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-black/5 bg-card p-5 text-center shadow-xs">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Bedrooms</p>
                    <p className="mt-2 text-lg font-bold text-slate-800 flex items-center justify-center gap-2">
                      <Bed className="size-5 text-primary" />
                      {property.bedrooms} Beds
                    </p>
                  </div>
                  <div className="rounded-2xl border border-black/5 bg-card p-5 text-center shadow-xs">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Bathrooms</p>
                    <p className="mt-2 text-lg font-bold text-slate-800 flex items-center justify-center gap-2">
                      <Bath className="size-5 text-primary" />
                      {property.bathrooms} Baths
                    </p>
                  </div>
                  <div className="rounded-2xl border border-black/5 bg-card p-5 text-center shadow-xs">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Area</p>
                    <p className="mt-2 text-lg font-bold text-slate-800 flex items-center justify-center gap-2">
                      <Maximize className="size-5 text-primary" />
                      {property.area.toLocaleString()} Sqft
                    </p>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-slate-800">Property Description</h3>
                  <p className="text-lg leading-relaxed text-slate-600">
                    {property.description || "Welcome to this extraordinary property, offering a perfect blend of elegance, comfort, and modern convenience. Situated in a highly desirable neighborhood of Kochi, this home features spacious living areas, high-end finishes, and abundance of natural light throughout."}
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    Every detail of this residence has been carefully curated, from the premium flooring to the energy-efficient fixtures. Perfect for families looking for an upscale lifestyle, or investors seeking a high-yielding asset in a growing market. Enjoy the convenience of nearby shopping centers, excellent schools, and beautiful local parks.
                  </p>
                </div>

                {/* Amenities */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-slate-800">Amenities & Features</h3>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center gap-3 text-slate-600 bg-card p-4 rounded-xl border border-black/5 shadow-xs">
                        <CheckCircle2 className="size-5 text-primary shrink-0" />
                        <span className="font-medium text-sm">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Agent Card */}
                <div className="rounded-3xl border border-black/5 bg-card p-6 shadow-sm flex flex-col sm:flex-row items-center gap-6">
                  <div className="relative size-20 rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200"
                      alt="Sarah Jenkins"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center sm:text-left space-y-1">
                    <h4 className="text-lg font-bold text-slate-800">Sarah Jenkins</h4>
                    <p className="text-sm font-medium text-primary">Senior Property Specialist</p>
                    <p className="text-xs text-slate-400">Managing Agent since 2018</p>
                  </div>
                  <div className="sm:ml-auto flex gap-3">
                    <a 
                      href="tel:+919876543210" 
                      className="inline-flex size-11 items-center justify-center rounded-xl border border-black/10 text-slate-600 hover:text-primary hover:border-primary transition duration-200"
                    >
                      <Phone className="size-5" />
                    </a>
                    <a 
                      href="mailto:sarah@bjjestate.com" 
                      className="inline-flex size-11 items-center justify-center rounded-xl border border-black/10 text-slate-600 hover:text-primary hover:border-primary transition duration-200"
                    >
                      <Mail className="size-5" />
                    </a>
                  </div>
                </div>

              </div>

              {/* Right Column: Contact/Inquiry Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-28 rounded-3xl border border-black/5 bg-card p-6 shadow-md space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">Request Details</h3>
                    <p className="mt-1 text-sm text-slate-400">Fill out this form and we'll get in touch with you shortly.</p>
                  </div>
                  
                  <form className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        Your Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 size-5 text-slate-400" />
                        <input 
                          type="text" 
                          placeholder="John Doe" 
                          className="w-full h-12 pl-11 pr-4 rounded-xl border border-black/10 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3.5 size-5 text-slate-400" />
                        <input 
                          type="email" 
                          placeholder="john@example.com" 
                          className="w-full h-12 pl-11 pr-4 rounded-xl border border-black/10 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3.5 size-5 text-slate-400" />
                        <input 
                          type="tel" 
                          placeholder="+91 98765 43210" 
                          className="w-full h-12 pl-11 pr-4 rounded-xl border border-black/10 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        Message
                      </label>
                      <textarea 
                        rows={4}
                        defaultValue={`Hi, I am interested in "${property.title}" and would like to schedule a viewing. Please contact me.`}
                        className="w-full p-4 rounded-xl border border-black/10 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition resize-none text-sm"
                        required
                      />
                    </div>
                    
                    <Button variant="primary" fullWidth className="mt-2 shadow-sm">
                      Send Inquiry
                    </Button>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </FrontendLayout>
  );
}
