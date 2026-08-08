"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/general/Footer";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import PropertyCard from "@/components/properties/PropertyCard";
import { dummyProperties } from "@/constants/dummyProperties";
import { Search, SlidersHorizontal, Map, Grid, List, Check } from "lucide-react";
import Button from "@/components/ui/Button";

function MarketplacePage() {
  const searchParams = useSearchParams();
  const initialStatus = searchParams.get("status") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState(initialStatus);
  const [selectedType, setSelectedType] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [priceRange, setPriceRange] = useState("all");
  const [beds, setBeds] = useState("all");

  // Sync state if URL changes
  React.useEffect(() => {
    const status = searchParams.get("status") || "all";
    setSelectedStatus(status);
  }, [searchParams]);

  // Filter properties
  const filteredProperties = useMemo(() => {
    return dummyProperties.filter((property) => {
      // Search matching
      const matchesSearch =
        property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.toLowerCase().includes(searchQuery.toLowerCase());

      // Status matching
      const isRent = property.status.toLowerCase().includes("rent");
      const isSale = property.status.toLowerCase().includes("sale");
      
      let matchesStatus = true;
      if (selectedStatus === "rent") {
        matchesStatus = isRent;
      } else if (selectedStatus === "sale") {
        matchesStatus = isSale;
      }

      // Type matching
      let matchesType = true;
      if (selectedType !== "all") {
        if (selectedType === "apartment") {
          matchesType = property.type.toLowerCase().startsWith("apart");
        } else if (selectedType === "villa") {
          matchesType = property.type.toLowerCase() === "villa";
        }
      }

      // Bed matching
      let matchesBeds = true;
      if (beds !== "all") {
        matchesBeds = property.bedrooms >= parseInt(beds);
      }

      return matchesSearch && matchesStatus && matchesType && matchesBeds;
    });
  }, [searchQuery, selectedStatus, selectedType, beds]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedStatus("all");
    setSelectedType("all");
    setPriceRange("all");
    setBeds("all");
  };

  return (
    <FrontendLayout>
      <Navbar />

      <main className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-16">
        {/* Marketplace Header */}
        <div className="bg-white border-b border-slate-200 shadow-sm py-8 mb-8">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Property Marketplace
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Discover, buy, and rent premium real estate properties around the world.
              </p>
            </div>
            <div className="flex items-center gap-3 bg-slate-100 p-1.5 rounded-2xl">
              <button
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition ${
                  viewMode === "grid" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <Grid className="size-4" /> Grid
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition ${
                  viewMode === "list" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <List className="size-4" /> List
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Sidebar Filters */}
            <aside className="w-full lg:w-72 shrink-0">
              <div className="sticky top-32 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <SlidersHorizontal className="size-5 text-primary" />
                    Filters
                  </h2>
                  <button onClick={clearFilters} className="text-xs font-semibold text-primary hover:underline">
                    Reset
                  </button>
                </div>

                {/* Search */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-700">Keyword Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 size-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Location, title..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full h-10 pl-9 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-primary focus:bg-white transition"
                    />
                  </div>
                </div>

                {/* Status */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-700">Property Status</label>
                  <div className="grid grid-cols-2 gap-2">
                    {["all", "rent", "sale"].map((status) => (
                      <button
                        key={status}
                        onClick={() => setSelectedStatus(status)}
                        className={`py-2 rounded-xl text-sm font-medium border transition ${
                          selectedStatus === status 
                          ? "border-primary bg-primary/5 text-primary" 
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        {status === "all" ? "Any" : status === "rent" ? "For Rent" : "For Sale"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Type */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-700">Property Type</label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-primary focus:bg-white transition cursor-pointer"
                  >
                    <option value="all">All Types</option>
                    <option value="apartment">Apartment</option>
                    <option value="villa">Villa</option>
                  </select>
                </div>

                {/* Bedrooms */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-700">Bedrooms</label>
                  <div className="flex gap-2">
                    {["all", "1", "2", "3", "4+"].map((num) => (
                      <button
                        key={num}
                        onClick={() => setBeds(num === "4+" ? "4" : num)}
                        className={`flex-1 py-2 rounded-xl text-sm font-medium border transition ${
                          (beds === num || (num === "4+" && beds === "4"))
                          ? "border-primary bg-primary/5 text-primary" 
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        {num === "all" ? "Any" : num}
                      </button>
                    ))}
                  </div>
                </div>

                <Button variant="primary" className="w-full justify-center">
                  Apply Filters
                </Button>
              </div>
            </aside>

            {/* Properties List/Grid */}
            <div className="flex-1">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-slate-600 font-medium">
                  Showing <span className="font-bold text-slate-900">{filteredProperties.length}</span> properties
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-500">Sort by:</span>
                  <select className="text-sm font-medium bg-transparent border-none focus:outline-none cursor-pointer">
                    <option>Recommended</option>
                    <option>Newest</option>
                    <option>Price (Low to High)</option>
                    <option>Price (High to Low)</option>
                  </select>
                </div>
              </div>

              {filteredProperties.length > 0 ? (
                <div className={`grid gap-6 ${viewMode === "grid" ? "md:grid-cols-2 xl:grid-cols-2" : "grid-cols-1"}`}>
                  {filteredProperties.map((property) => (
                    <div key={property.id} className={viewMode === "list" ? "h-[300px] max-w-full" : ""}>
                       <PropertyCard property={property} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-24 rounded-3xl border border-dashed border-slate-300 bg-white">
                  <div className="mx-auto w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <Search className="size-8 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">No properties found</h3>
                  <p className="mt-2 text-slate-500 max-w-md mx-auto">
                    Try adjusting your filters or search query to find what you're looking for.
                  </p>
                  <Button variant="outline" className="mt-6" onClick={clearFilters}>
                    Clear All Filters
                  </Button>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </FrontendLayout>
  );
}

export default function MarketplacePageWrapper() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-800">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
      </div>
    }>
      <MarketplacePage />
    </Suspense>
  );
}
