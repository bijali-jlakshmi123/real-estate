"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/general/Footer";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import PropertyCard from "@/components/properties/PropertyCard";
import { dummyProperties } from "@/constants/dummyProperties";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Button from "@/components/ui/Button";

function PropertiesPage() {
  const searchParams = useSearchParams();
  const initialStatus = searchParams.get("status") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState(initialStatus);
  const [selectedType, setSelectedType] = useState("all");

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

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [searchQuery, selectedStatus, selectedType]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedStatus("all");
    setSelectedType("all");
  };

  return (
    <FrontendLayout>
      <Navbar />

      <main className="min-h-screen bg-background text-text pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          
          {/* Header */}
          <div className="relative max-w-3xl mb-12">
            <div className="absolute -left-4 top-0 h-16 w-1 rounded-full bg-primary"></div>
            <p className="pl-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Discover Properties
            </p>
            <h1 className="pl-4 mt-3 text-4xl font-bold text-slate-900 md:text-5xl">
              Find Your Perfect Space
            </h1>
          </div>

          {/* Search and Filters Bar */}
          <div className="mb-10 rounded-3xl border border-black/5 bg-card p-6 shadow-md space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-3.5 size-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by title, location, city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-12 pl-12 pr-4 rounded-2xl border border-black/10 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition"
                />
              </div>

              {/* Status Select */}
              <div className="flex gap-2 min-w-[200px]">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full h-12 px-4 rounded-2xl border border-black/10 bg-slate-50/50 text-slate-800 focus:outline-none focus:border-primary focus:bg-white transition cursor-pointer font-medium text-sm"
                >
                  <option value="all">All Statuses</option>
                  <option value="rent">For Rent</option>
                  <option value="sale">For Sale</option>
                </select>
              </div>

              {/* Type Select */}
              <div className="flex gap-2 min-w-[200px]">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full h-12 px-4 rounded-2xl border border-black/10 bg-slate-50/50 text-slate-800 focus:outline-none focus:border-primary focus:bg-white transition cursor-pointer font-medium text-sm"
                >
                  <option value="all">All Types</option>
                  <option value="apartment">Apartment</option>
                  <option value="villa">Villa</option>
                </select>
              </div>
            </div>

            {/* Filter tags & Reset */}
            {(searchQuery || selectedStatus !== "all" || selectedType !== "all") && (
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-slate-500 mr-2">Active Filters:</span>
                  
                  {searchQuery && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full">
                      Query: "{searchQuery}"
                      <button onClick={() => setSearchQuery("")} className="hover:text-primary"><X className="size-3" /></button>
                    </span>
                  )}

                  {selectedStatus !== "all" && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full capitalize">
                      Status: {selectedStatus}
                      <button onClick={() => setSelectedStatus("all")} className="hover:text-primary"><X className="size-3" /></button>
                    </span>
                  )}

                  {selectedType !== "all" && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full capitalize">
                      Type: {selectedType}
                      <button onClick={() => setSelectedType("all")} className="hover:text-primary"><X className="size-3" /></button>
                    </span>
                  )}
                </div>

                <button
                  onClick={clearFilters}
                  className="text-sm font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

          {/* Properties Grid */}
          {filteredProperties.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 rounded-3xl border border-dashed border-slate-200 bg-slate-50/50">
              <SlidersHorizontal className="size-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800">No properties found</h3>
              <p className="mt-2 text-slate-500 max-w-sm mx-auto">
                We couldn't find any properties matching your current search or filter criteria. Try adjusting them.
              </p>
              <Button variant="outline" className="mt-6" onClick={clearFilters}>
                Reset Filters
              </Button>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </FrontendLayout>
  );
}

export default function PropertiesPageWrapper() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-800">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
      </div>
    }>
      <PropertiesPage />
    </Suspense>
  );
}
