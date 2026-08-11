"use client";

import { useState } from "react";

// Replace with your Google Apps Script Web App URL (or same URL used for sponsor page)
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzu9Gi8LAyMsexmwVnZe6v2D7mK0qSDLgXeZ-9VkzkNDjywRB6THmj_hxhDJw3RicI80g/exec";

export default function GeneralPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+974",
    phone: "",
    currency: "QAR",
    amount: "",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow numbers and decimal point
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setFormData({ ...formData, amount: value });
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow digits for phone number
    const value = e.target.value.replace(/\D/g, "");
    setFormData({ ...formData, phone: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const payload = {
      type: "General Contribution",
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
      setErrorMessage("Failed to submit details. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: "",
      email: "",
      countryCode: "+974",
      phone: "",
      currency: "QAR",
      amount: "",
      notes: "",
    });
  };

  return (
    <main className="min-h-screen bg-slate-50/50 py-12">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="rounded-2xl bg-white p-6 sm:p-10 shadow-sm border border-slate-200">
          
          <div className="mb-8 text-center">
            <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              General Contribution
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Support our ongoing charity initiatives with a general donation.
            </p>
          </div>

          {isSubmitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-2xl font-bold">
                ✓
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Thank You!</h2>
              <p className="mt-2 text-slate-600 text-sm max-w-md mx-auto">
                Your general contribution interest of <span className="font-semibold text-slate-900">{formData.currency} {formData.amount}</span> has been received. Our team will contact you shortly.
              </p>
              <button
                onClick={handleReset}
                className="mt-6 rounded-lg bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition"
              >
                Close & Make Another Contribution
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMessage && (
                <div className="rounded-lg bg-red-50 p-3 text-xs text-red-700 border border-red-200">
                  {errorMessage}
                </div>
              )}

              {/* 1. Name of Person */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              {/* 2. Email (Optional) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="yourname@example.com"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              {/* 3. Country Code + Mobile Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Contact Number <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2">
                  <select
                    value={formData.countryCode}
                    onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700"
                  >
                    <option value="+974">🇶🇦 Qatar (+974)</option>
                    <option value="+966">🇸🇦 KSA (+966)</option>
                    <option value="+971">🇦🇪 UAE (+971)</option>
                    <option value="+91">🇮🇳 IN (+91)</option>
                    <option value="+1">🇺🇸 US (+1)</option>
                  </select>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    placeholder="33123456"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              {/* Currency + Amount (Numbers Only, Default QAR) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Contribution Amount <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2">
                  <select
                    value={formData.currency}
                    onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700"
                  >
                    <option value="QAR">QAR (Qatari Riyal)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="SAR">SAR</option>
                    <option value="AED">AED</option>
                  </select>
                  <input
                    type="text"
                    inputMode="decimal"
                    required
                    value={formData.amount}
                    onChange={handleAmountChange}
                    placeholder="e.g. 500"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              {/* Notes (Optional) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Notes <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Any additional remarks or preferences..."
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-lg bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white shadow hover:bg-teal-800 disabled:opacity-50 transition"
                >
                  {isSubmitting ? "Submitting..." : "Submit Contribution"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}