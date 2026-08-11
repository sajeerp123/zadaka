"use client";

import { useState } from "react";

// Google Web App URL to receive inquiry emails/data
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzu9Gi8LAyMsexmwVnZe6v2D7mK0qSDLgXeZ-9VkzkNDjywRB6THmj_hxhDJw3RicI80g/exec";

export default function ContactsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+974",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const payload = {
      type: "Inquiry / Contact",
      ...formData,
      submittedAt: new Date().toISOString(),
    };

    try {
      if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL !== "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE") {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        console.warn("Google Script URL not configured yet. Payload:", payload);
      }
      setIsSubmitted(true);
    } catch (err) {
      console.error("Submission error:", err);
      setErrorMessage("Failed to send your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50/50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="mb-10 text-center sm:text-left">
          <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 text-slate-600">
            Have questions or need assistance? Reach out to our team in Qatar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Left Column: Contact Cards & Info (5 cols) */}
          <div className="space-y-6 lg:col-span-5">
            
            {/* Address */}
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 font-bold">
                  📍
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Office Address</h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    Hope Forward Charity Foundation<br />
                    Building 42, Street 850, Zone 24<br />
                    Doha, State of Qatar
                  </p>
                </div>
              </div>
            </div>

            {/* Phone & WhatsApp */}
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 font-bold">
                  📞
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Qatar Phone & WhatsApp</h3>
                  <p className="mt-1 text-sm text-slate-600">+974 4412 3456</p>
                  <p className="text-sm text-slate-600">+974 3312 3456 (WhatsApp)</p>
                  
                  <a
                    href="https://wa.me/97433123456"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow hover:bg-emerald-700 transition"
                  >
                    💬 Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Google Map Link */}
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 font-bold">
                  🗺️
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Map Location</h3>
                  <p className="mt-1 text-sm text-slate-600 mb-3">
                    Visit us during official working hours (Sun - Thu: 8:00 AM - 4:00 PM).
                  </p>
                  <a
                    href="https://maps.google.com/?q=Doha,Qatar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                  >
                    Open in Google Maps ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form (7 cols) */}
          <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-sm border border-slate-200 lg:col-span-7">
            <h2 className="text-xl font-bold text-slate-900 mb-2">Send an Inquiry</h2>
            <p className="text-xs text-slate-500 mb-6">
              Fill out the form below and our response team will get back to you directly.
            </p>

            {isSubmitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 font-bold text-xl">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-slate-900">Message Sent!</h3>
                <p className="mt-2 text-sm text-slate-600 max-w-sm mx-auto">
                  Thank you for contacting us. We have received your inquiry and will reply shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 rounded-lg bg-teal-700 px-5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="rounded-lg bg-red-50 p-3 text-xs text-red-700 border border-red-200">
                    {errorMessage}
                  </div>
                )}

                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="yourname@example.com"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                  />
                </div>

                {/* Contact Number */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contact Number <span className="text-slate-400">(Optional)</span>
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={formData.countryCode}
                      onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                      className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-2 text-sm font-semibold text-slate-700"
                    >
                      <option value="+974">🇶🇦 Qatar (+974)</option>
                      <option value="+966">🇸🇦 KSA (+966)</option>
                      <option value="+971">🇦🇪 UAE (+971)</option>
                      <option value="+91">🇮🇳 IN (+91)</option>
                      <option value="+1">🇺🇸 US (+1)</option>
                    </select>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="3312 3456"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Sponsorship Inquiry, General Question"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-teal-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-teal-700 py-3 text-sm font-semibold text-white shadow hover:bg-teal-800 disabled:opacity-50 transition"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}