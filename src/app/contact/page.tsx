import React from "react";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/general/Footer";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  const contactInfo = [
    {
      icon: <Phone className="size-6 text-primary" />,
      label: "Call Us",
      value: "+91 98765 43210",
      sub: "Mon - Sat: 9am to 6pm"
    },
    {
      icon: <Mail className="size-6 text-primary" />,
      label: "Email Support",
      value: "info@bjjestate.com",
      sub: "We respond within 24 hours"
    },
    {
      icon: <MapPin className="size-6 text-primary" />,
      label: "Our Office",
      value: "Ernakulam, Kochi, Kerala",
      sub: "Palarivattom Junction, 682025"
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
              Contact Us
            </p>
            <h1 className="pl-4 mt-3 text-4xl font-bold text-slate-900 md:text-5xl">
              Let's Start a Conversation
            </h1>
            <p className="pl-4 mt-4 text-slate-500 text-lg">
              Have questions about a listing, property management, or pricing? Reach out to us directly.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            
            {/* Left Info Columns */}
            <div className="lg:col-span-1 space-y-6">
              {contactInfo.map((info, idx) => (
                <div key={idx} className="rounded-3xl border border-black/5 bg-card p-6 shadow-xs flex items-start gap-4">
                  <div className="p-3 bg-primary/5 rounded-2xl shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-400 text-xs uppercase tracking-wider">{info.label}</h3>
                    <p className="mt-1 font-bold text-slate-800 text-lg">{info.value}</p>
                    <p className="text-xs text-slate-500 mt-1">{info.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-2">
              <div className="rounded-3xl border border-black/5 bg-card p-8 shadow-md">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Send Us a Message</h3>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        Full Name
                      </label>
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full h-12 px-4 rounded-xl border border-black/10 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        Email Address
                      </label>
                      <input 
                        type="email" 
                        placeholder="john@example.com" 
                        className="w-full h-12 px-4 rounded-xl border border-black/10 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Subject
                    </label>
                    <input 
                      type="text" 
                      placeholder="Inquiry regarding a property purchase" 
                      className="w-full h-12 px-4 rounded-xl border border-black/10 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Message
                    </label>
                    <textarea 
                      rows={6}
                      placeholder="Write your details or requirements here..." 
                      className="w-full p-4 rounded-xl border border-black/10 bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition resize-none"
                      required
                    />
                  </div>

                  <Button variant="primary" className="px-10">
                    Send Message
                  </Button>
                </form>
              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </FrontendLayout>
  );
}
