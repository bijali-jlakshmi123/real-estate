import React from "react";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/general/Footer";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import { Calendar, Clock, User, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function BlogPage() {
  const posts = [
    {
      title: "5 Essential Tips for First-Time Home Buyers in Kochi",
      excerpt: "Navigating the property market can be daunting. Learn the key factors to evaluate, from area sizing to legal title approvals, before securing your first duplex.",
      date: "June 25, 2026",
      readTime: "5 min read",
      author: "Marcus Joseph",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      title: "Why Kochi's Luxury Villa Market is Experiencing Unprecedented Growth",
      excerpt: "An in-depth look at infrastructure updates, premium residential demand, and investment yields driving villas and apartments in Kochi.",
      date: "June 18, 2026",
      readTime: "8 min read",
      author: "Sarah Jenkins",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400&h=250"
    },
    {
      title: "Apartment vs. Villa: Finding the Perfect Fit for Your Family",
      excerpt: "Comparing maintenance factors, amenity accessibilities, spatial privacy, and long-term appreciation potentials to help guide your purchasing decisions.",
      date: "June 10, 2026",
      readTime: "6 min read",
      author: "Alexander Jacob",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400&h=250"
    }
  ];

  return (
    <FrontendLayout>
      <Navbar />

      <main className="min-h-screen bg-background text-text pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          
          {/* Header */}
          <div className="relative max-w-3xl mb-12">
            <div className="absolute -left-4 top-0 h-16 w-1 rounded-full bg-primary"></div>
            <p className="pl-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Our Blog
            </p>
            <h1 className="pl-4 mt-3 text-4xl font-bold text-slate-900 md:text-5xl">
              Insights & Market Updates
            </h1>
            <p className="pl-4 mt-4 text-slate-500 text-lg">
              Stay informed with real estate advice, local market analyses, and home decor inspirations from our expert brokers.
            </p>
          </div>

          {/* Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, idx) => (
              <article key={idx} className="group rounded-3xl border border-black/5 bg-card overflow-hidden shadow-xs hover:shadow-md transition duration-350 flex flex-col h-full">
                {/* Image */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover transition group-hover:scale-105 duration-500"
                  />
                </div>
                {/* Meta details */}
                <div className="p-6 space-y-4 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    <span className="flex items-center gap-1">
                      <Calendar className="size-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-800 group-hover:text-primary transition duration-200">
                    <Link href="#">{post.title}</Link>
                  </h2>

                  <p className="text-sm text-slate-500 leading-relaxed flex-1">
                    {post.excerpt}
                  </p>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-medium">By {post.author}</span>
                    <Link 
                      href="#" 
                      className="inline-flex items-center text-xs font-bold text-primary hover:underline gap-1 group-hover:gap-1.5 transition-all"
                    >
                      Read Article
                      <ChevronRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </FrontendLayout>
  );
}
