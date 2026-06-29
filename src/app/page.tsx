import Navbar from "@/components/navbar/Navbar";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import SearchBox from "@/components/home/SearchBox";
import RecentProperties from "@/components/home/RecentProperties";
import Footer from "@/components/general/Footer";
export default function Home() {
  return (
    <FrontendLayout>
      <Navbar />

      <section
        className="
          relative flex min-h-screen items-center overflow-hidden
          bg-[url('/images/hero.jpg')]
          bg-cover bg-center
          pt-32 lg:pt-36 py-2
        "
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/50 to-transparent" />

        {/* Content */}
        <div className="relative z-10 w-full">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">
              <div className="h-2 w-2 rounded-full bg-primary" />

              <span className="text-sm font-medium tracking-wide text-white">
                Premium Estate Marketplace
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-4xl text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
              Find Your Dream Property
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              Discover premium villas, apartments, and commercial spaces in the
              most desirable locations.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              {/* Search box*/}
              <SearchBox />
            </div>
          </div>
        </div>
      </section>
      <RecentProperties />
      <Footer />
    </FrontendLayout>
  );
}
