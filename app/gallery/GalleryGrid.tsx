"use client";

import { useState } from "react";
import Image from "next/image";

export interface GalleryItem {
  id: string;
  title: string;
  category: "Events" | "Projects" | "Sponsorships" | "Community";
  imageUrl: string;
  location?: string;
  date?: string;
  caption?: string;
}

// Custom sample data referencing local public images
const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Community Relief Distribution",
    category: "Events",
    imageUrl: "/images/project1.jfif",
    location: "Kolkata, India",
    date: "Aug 2026",
    caption: "Providing essential food kits, clean drinking water, and immediate supplies to over 200 families.",
  },
  {
    id: "2",
    title: "Sustainable Housing Initiative",
    category: "Projects",
    imageUrl: "/images/project2.jpg",
    location: "Rural West Bengal",
    date: "Jul 2026",
    caption: "Rebuilding resilient homes and roofing structures for vulnerable families prior to the monsoon season.",
  },
  {
    id: "3",
    title: "Direct Case Sponsorship Handover",
    category: "Sponsorships",
    imageUrl: "/images/project3.jfif",
    location: "District Office",
    date: "Jun 2026",
    caption: "Connecting generous sponsors directly with verified medical and educational support cases.",
  },
  {
    id: "4",
    title: "Youth Skill & Education Workshop",
    category: "Community",
    imageUrl: "/images/project6.jpg",
    location: "Community Center",
    date: "May 2026",
    caption: "Empowering children and young adults through foundational learning modules and mentorship.",
  },
  {
    id: "5",
    title: "Clean Water Well Construction",
    category: "Projects",
    imageUrl: "/images/project7.jfif",
    location: "Village Site #4",
    date: "Apr 2026",
    caption: "Installing sustainable deep water wells to ensure permanent safe drinking water access.",
  },
  {
    id: "6",
    title: "Annual Volunteer Recognition",
    category: "Events",
    imageUrl: "/images/project8.jfif",
    location: "Main Auditorium",
    date: "Mar 2026",
    caption: "Celebrating the dedicated volunteers whose grassroots work drives our vision forward every day.",
  },
];

const categories = ["All", "Events", "Projects", "Sponsorships", "Community"];

export default function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="mb-12 flex flex-wrap justify-center gap-2 sm:gap-3">
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`relative rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 focus:outline-none ${
                isActive
                  ? "bg-teal-800 text-white shadow-lg shadow-teal-900/20 scale-105"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-teal-600 hover:text-teal-800 hover:bg-teal-50/50"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Gallery Cards Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveImage(item)}
            className="group relative cursor-pointer overflow-hidden rounded-3xl bg-white shadow-sm border border-slate-200/80 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-200"
          >
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              {/* Subtle Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              
              {/* Category Tag */}
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-teal-900 shadow-sm">
                  {item.category}
                </span>
              </div>

              {/* Quick View Icon on Hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="rounded-full bg-white/90 p-3 text-slate-900 shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6">
              <div className="flex items-center justify-between text-xs text-slate-400 font-medium mb-2">
                <span>{item.location || "Hope Forward"}</span>
                <span>{item.date}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                {item.title}
              </h3>
              {item.caption && (
                <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2">
                  {item.caption}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 sm:p-6 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-4xl w-full overflow-hidden rounded-3xl bg-white shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/60 text-white backdrop-blur-md transition hover:bg-slate-900"
              aria-label="Close Modal"
            >
              ✕
            </button>

            {/* Large Image Frame */}
            <div className="relative aspect-[16/10] w-full bg-slate-950">
              <Image
                src={activeImage.imageUrl}
                alt={activeImage.title}
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Modal Info Footer */}
            <div className="p-6 sm:p-8 bg-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800">
                  {activeImage.category}
                </span>
                {activeImage.location && (
                  <span className="text-xs font-semibold text-slate-400">
                    📍 {activeImage.location}
                  </span>
                )}
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                {activeImage.title}
              </h3>
              {activeImage.caption && (
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {activeImage.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}