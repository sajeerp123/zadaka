"use client";

import { useState, useMemo } from "react";
import { CaseItem } from "@/lib/get-cases";

// PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE:
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzu9Gi8LAyMsexmwVnZe6v2D7mK0qSDLgXeZ-9VkzkNDjywRB6THmj_hxhDJw3RicI80g/exec";

interface SponsorTableProps {
  initialCases: CaseItem[];
}

export default function SponsorTable({ initialCases }: SponsorTableProps) {
  // 1. Filter state default is "Interested"
  const [selectedStatus, setSelectedStatus] = useState<string>("Interested");
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Modal State
  const [selectedCase, setSelectedCase] = useState<CaseItem | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+974", // Default Qatar Code
    phone: "",
    email: "",
    coPerson: "",
    contributionType: "Full", // "Full" or "Part"
  });

  // Filter cases based on dropdown and search input
  const filteredCases = useMemo(() => {
    return initialCases.filter((item) => {
      const matchesStatus =
        selectedStatus === "All"
          ? true
          : item.action.toLowerCase() === selectedStatus.toLowerCase();

      const matchesSearch =
        searchTerm === "" ||
        item.applicationId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.caseSummary.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [initialCases, selectedStatus, searchTerm]);

  const handleOpenModal = (caseItem: CaseItem) => {
    setSelectedCase(caseItem);
    setIsSubmitted(false);
    setSubmitError(null);
    setFormData({
      name: "",
      countryCode: "+974",
      phone: "",
      email: "",
      coPerson: "",
      contributionType: "Full",
    });
  };

  const handleCloseModal = () => {
    setSelectedCase(null);
    setIsSubmitted(false);
    setIsSubmitting(false);
    setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      caseId: selectedCase?.applicationId,
      ...formData,
    };

    try {
      if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL !== "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE") {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors", // Google Apps Script handles no-cors redirects seamlessly
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
      } else {
        console.warn("Google Script URL is not configured yet. Payload logged:", payload);
      }
      setIsSubmitted(true);
    } catch (err) {
      console.error("Submission error:", err);
      setSubmitError("There was an error saving your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Filter & Search Controls */}
      <div className="flex flex-col gap-4 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between border border-slate-200">
        <div className="flex items-center gap-3">
          <label htmlFor="status-filter" className="text-sm font-semibold text-slate-700 whitespace-nowrap">
            Filter Status:
          </label>
          <select
            id="status-filter"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          >
            <option value="Interested">Interested (Default)</option>
            <option value="Booked">Booked</option>
            <option value="Completed">Completed</option>
            <option value="All">All Cases</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search Application ID, Area, Category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>
      </div>

      {/* Main Data Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100 text-xs uppercase text-slate-600 border-b border-slate-200">
            <tr>
              <th scope="col" className="px-4 py-3 font-bold">S.No</th>
              <th scope="col" className="px-4 py-3 font-bold">Application ID</th>
              <th scope="col" className="px-4 py-3 font-bold">Category</th>
              <th scope="col" className="px-4 py-3 font-bold">Area</th>
              <th scope="col" className="px-4 py-3 font-bold min-w-[200px]">Case Summary</th>
              <th scope="col" className="px-4 py-3 font-bold">Amount</th>
              <th scope="col" className="px-4 py-3 font-bold">Date</th>
              <th scope="col" className="px-4 py-3 font-bold text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {filteredCases.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-slate-500">
                  No cases found matching the selection.
                </td>
              </tr>
            ) : (
              filteredCases.map((item, index) => {
                const isInterested = item.action.toLowerCase() === "interested";
                const isBooked = item.action.toLowerCase() === "booked";

                return (
                  <tr key={item.applicationId || index} className="hover:bg-slate-50/80 transition-colors">
                    {/* 1. Serial Number */}
                    <td className="px-4 py-3 font-medium text-slate-500">{index + 1}</td>
                    
                    {/* 2. Application ID */}
                    <td className="px-4 py-3 font-semibold text-teal-800">{item.applicationId}</td>
                    
                    {/* 3. Category */}
                    <td className="px-4 py-3">{item.category}</td>
                    
                    {/* 4. Area */}
                    <td className="px-4 py-3">{item.area}</td>
                    
                    {/* 5. Case Summary */}
                    <td className="px-4 py-3 max-w-xs truncate" title={item.caseSummary}>
                      {item.caseSummary}
                    </td>
                    
                    {/* 6. Amount */}
                    <td className="px-4 py-3 font-medium text-slate-900">{item.amount}</td>
                    
                    {/* 7. Date */}
                    <td className="px-4 py-3 text-slate-600">{item.date}</td>
                    
                    {/* 8. Action Column */}
                    <td className="px-4 py-3 text-center">
                      {isInterested ? (
                        <button
                          onClick={() => handleOpenModal(item)}
                          className="inline-flex items-center justify-center rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-colors"
                        >
                          Interested
                        </button>
                      ) : isBooked ? (
                        <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                          Booked
                        </span>
                      ) : (
                        <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                          {item.action || "Completed"}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* POPUP MODAL */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl border border-slate-100 relative">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Sponsor Case: {selectedCase.applicationId}
                </h3>
                <p className="text-xs text-slate-500">
                  Category: {selectedCase.category} · Area: {selectedCase.area}
                </p>
              </div>
              <button
                onClick={handleCloseModal}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            {isSubmitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 font-bold text-xl">
                  ✓
                </div>
                <h4 className="text-xl font-bold text-slate-900">Thank You!</h4>
                <p className="mt-2 text-sm text-slate-600">
                  Your interest in sponsoring **{selectedCase.applicationId}** has been registered. Our team will contact you shortly.
                </p>
                <button
                  onClick={handleCloseModal}
                  className="mt-6 rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div className="rounded-lg bg-teal-50 p-3 text-xs text-teal-900">
                  <p><strong>Amount Needed:</strong> {selectedCase.amount}</p>
                  <p className="mt-1 line-clamp-2"><strong>Summary:</strong> {selectedCase.caseSummary}</p>
                </div>

                {submitError && (
                  <div className="rounded-lg bg-red-50 p-3 text-xs text-red-700 border border-red-200">
                    {submitError}
                  </div>
                )}

                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
                  />
                </div>

                {/* Contact Number + Default Qatar (+974) */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Contact Number <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-1 flex gap-2">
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
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="3312 3456"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Email (Optional) */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Email Address <span className="text-slate-400">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="yourname@example.com"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
                  />
                </div>

                {/* C/O Person Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    C/O Person Name
                  </label>
                  <input
                    type="text"
                    value={formData.coPerson}
                    onChange={(e) => setFormData({ ...formData, coPerson: e.target.value })}
                    placeholder="Care of / reference person name"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
                  />
                </div>

                {/* Contribution Option */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contribution Type
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="contribution"
                        value="Full"
                        checked={formData.contributionType === "Full"}
                        onChange={() => setFormData({ ...formData, contributionType: "Full" })}
                        className="text-teal-600 focus:ring-teal-500"
                      />
                      Full Contribution
                    </label>
                    <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="contribution"
                        value="Part"
                        checked={formData.contributionType === "Part"}
                        onChange={() => setFormData({ ...formData, contributionType: "Part" })}
                        className="text-teal-600 focus:ring-teal-500"
                      />
                      Part Contribution
                    </label>
                  </div>
                </div>

                {/* Form Buttons */}
                <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-teal-700 px-5 py-2 text-xs font-semibold text-white shadow hover:bg-teal-800 disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Interest"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}