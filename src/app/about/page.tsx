import React from "react";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/general/Footer";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import { CheckCircle2, Shield, Award, Users } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: <Shield className="size-8 text-primary" />,
      title: "Uncompromising Integrity",
      description: "We build lasting relationships founded on trust, honesty, and transparency in every property transaction."
    },
    {
      icon: <Award className="size-8 text-primary" />,
      title: "Pursuit of Excellence",
      description: "From luxury villa curations to client consulting, we uphold the highest standards of service and quality."
    },
    {
      icon: <Users className="size-8 text-primary" />,
      title: "Client-Centric Philosophy",
      description: "Your dream home is our priority. We tailor our services to align perfectly with your vision and lifestyle requirements."
    }
  ];

  return (
    <FrontendLayout>
      <Navbar />

      <main className="min-h-screen bg-background text-text">
        {/* About Hero Banner */}
        <section className="relative bg-slate-950 py-32 lg:py-40 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
          
          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-sm font-medium tracking-wide text-white">About Our Company</span>
              </div>
              <h1 className="text-4xl font-bold leading-tight md:text-6xl text-white">
                Redefining the Real Estate Experience
              </h1>
              <p className="mt-6 text-lg text-slate-300">
                At BJJ Estate, we bridge the gap between premium properties and buyers in Kochi. We don't just sell spaces; we guide you to your next chapter.
              </p>
            </div>
          </div>
        </section>

        {/* Company Vision & Story */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
                  Kochi's Premier Property Partners
                </h2>
                <p className="mt-6 text-slate-600 leading-relaxed">
                  Founded with a vision to simplify real estate transactions, BJJ Estate has grown into a trusted market leader. We combine deep local insights, innovative search technologies, and bespoke advisory to deliver an unmatched standard of client success.
                </p>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  Whether you are seeking a modern family duplex in Ernakulam, a luxury villa with a private pool, or commercial hubs for expansion, our team is equipped with the resource network to close the perfect deal for you.
                </p>
              </div>
              <div className="relative h-96 w-full rounded-3xl overflow-hidden shadow-xl bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
                  alt="Modern Office Space"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-slate-900">Our Pillars of Operations</h2>
              <p className="mt-4 text-slate-500">Every member of our team lives and breathes the core values that have made us Kochi's most recommended agency.</p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {values.map((val, idx) => (
                <div key={idx} className="rounded-3xl border border-black/5 bg-white p-8 shadow-xs hover:shadow-md transition duration-300">
                  <div className="p-3 bg-primary/5 rounded-2xl inline-block mb-6">
                    {val.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{val.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Team Section */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-slate-900">Meet Our Leadership</h2>
              <p className="mt-4 text-slate-500">Expert minds bringing transparency and premium opportunities closer to you.</p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  name: "Alexander Jacob",
                  role: "Co-Founder & CEO",
                  image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300"
                },
                {
                  name: "Sarah Jenkins",
                  role: "Head of Acquisitions",
                  image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300"
                },
                {
                  name: "Marcus Joseph",
                  role: "Principal Broker",
                  image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300"
                }
              ].map((member, index) => (
                <div key={index} className="group overflow-hidden rounded-3xl border border-black/5 bg-white shadow-xs hover:shadow-md transition">
                  <div className="relative h-72 w-full bg-slate-50">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="absolute inset-0 w-full h-full object-cover transition group-hover:scale-105 duration-500"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-lg font-bold text-slate-800">{member.name}</h3>
                    <p className="text-sm font-semibold text-primary mt-1">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </FrontendLayout>
  );
}
