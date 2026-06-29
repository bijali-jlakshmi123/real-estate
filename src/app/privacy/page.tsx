import React from "react";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/general/Footer";
import FrontendLayout from "@/components/layouts/FrontendLayout";

export default function PrivacyPage() {
  return (
    <FrontendLayout>
      <Navbar />

      <main className="min-h-screen bg-background text-text pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-6">
          
          {/* Header */}
          <div className="relative mb-12">
            <div className="absolute -left-4 top-0 h-16 w-1 rounded-full bg-primary"></div>
            <p className="pl-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Legal Information
            </p>
            <h1 className="pl-4 mt-3 text-4xl font-bold text-slate-900 md:text-5xl">
              Privacy Policy
            </h1>
            <p className="pl-4 mt-2 text-xs text-slate-400">
              Last updated: June 29, 2026
            </p>
          </div>

          {/* Privacy Content */}
          <div className="rounded-3xl border border-black/5 bg-card p-8 md:p-10 shadow-xs space-y-8 text-slate-600 leading-relaxed">
            
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-800">1. Introduction</h2>
              <p>
                Welcome to BJJ Estate. We respect your privacy and are committed to protecting your personal data. This privacy policy informs you about how we look after your personal data when you visit our website, submit property inquiries, or communicate with our agents.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-800">2. Data We Collect</h2>
              <p>
                We may collect, use, store, and transfer different kinds of personal data about you, which we have grouped together as follows:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li><strong>Identity Data:</strong> First name, last name, and user title.</li>
                <li><strong>Contact Data:</strong> Email address and telephone numbers.</li>
                <li><strong>Usage Data:</strong> Information about how you use our website, products, and services.</li>
                <li><strong>Technical Data:</strong> IP address, browser type and version, and operating system.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-800">3. How We Use Your Data</h2>
              <p>
                We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>To provide you with information, listings, or viewings that you request from us.</li>
                <li>To contact you through our designated agents (e.g. following inquiry submissions).</li>
                <li>To improve our website, services, and client communications.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-800">4. Sharing Your Information</h2>
              <p>
                We do not sell your personal data to third parties. We may share your data with trusted partners, such as property owners or legal advisors, only when necessary to complete property transactions you have initiated.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-800">5. Data Security</h2>
              <p>
                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way. We limit access to your personal data to those agents and employees who have a business need to know.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-800">6. Contact Information</h2>
              <p>
                If you have any questions or complaints about this privacy policy or our data practices, please contact us at:
              </p>
              <p className="font-semibold text-slate-800">
                Email: privacy@bjjestate.com<br />
                Address: Palarivattom Junction, Ernakulam, Kochi, Kerala, 682025
              </p>
            </section>

          </div>

        </div>
      </main>

      <Footer />
    </FrontendLayout>
  );
}
