"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, GraduationCap, Clock, Award, ChevronRight, ArrowLeft } from "lucide-react";

const ALL_MOCK_TESTS = [
  { id: "1", title: "SSC CGL Tier-I Full Mock 01", category: "SSC", questions: "100 Q", time: "60 min", level: "Latest Pattern", marks: "200 Marks" },
  { id: "2", title: "SSC CGL Tier-I Full Mock 02", category: "SSC", questions: "100 Q", time: "60 min", level: "Advanced", marks: "200 Marks" },
  { id: "3", title: "SBI PO Prelims Full Mock 01", category: "Banking", questions: "100 Q", time: "60 min", level: "High Difficulty", marks: "100 Marks" },
  { id: "4", title: "IBPS PO Prelims Full Mock 01", category: "Banking", questions: "100 Q", time: "60 min", level: "Exam Standard", marks: "100 Marks" },
  { id: "5", title: "RRB NTPC CBT-1 Full Mock 01", category: "Railway", questions: "100 Q", time: "90 min", level: "Standard", marks: "100 Marks" },
  { id: "6", title: "UPSC CSAT Paper-2 Practice Set", category: "UPSC", questions: "80 Q", time: "120 min", level: "Concept Focused", marks: "200 Marks" },
  { id: "7", title: "CDS Combined Defence Full Mock", category: "Defence", questions: "120 Q", time: "120 min", level: "Strict Timer", marks: "100 Marks" },
  { id: "8", title: "CTET Paper-1 Pedagogy & Core", category: "Teaching", questions: "150 Q", time: "150 min", level: "Board Pattern", marks: "150 Marks" },
  { id: "9", title: "State PCS Prelims GS Paper 1", category: "State PSC", questions: "100 Q", time: "120 min", level: "Advanced", marks: "200 Marks" },
];

const CATEGORIES = ["All", "SSC", "Banking", "Railway", "UPSC", "Defence", "Teaching", "State PSC"];

export default function AllMockTestsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredTests = ALL_MOCK_TESTS.filter((test) => {
    const matchesSearch = test.title.toLowerCase().includes(search.toLowerCase()) || test.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || test.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-transparent text-[#0F172A] pt-28 pb-16">
      {/* Sticky Header */}
      <div className="border-b border-[#E2E8F0] bg-white/90 backdrop-blur sticky top-20 z-20 shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/competition" className="flex items-center gap-2 font-black text-lg tracking-tight text-[#0F172A] hover:text-[#0D9488] transition-colors">
            <ArrowLeft className="h-5 w-5 text-[#0D9488]" />
            <span>Back to Competition Home</span>
          </Link>
          <div className="flex items-center gap-2 font-extrabold text-sm text-[#0D9488]">
            <GraduationCap className="h-5 w-5" />
            <span>All Mock Tests Directory</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] mb-2">Complete Mock Test Library</h1>
          <p className="text-sm font-semibold text-[#475569]">Browse and attempt practice sets across all competitive exams with real-time analytics.</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0D9488]" />
            <input
              type="text"
              placeholder="Search mock tests by title or exam..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/40 placeholder:text-[#475569]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${
                    active ? "bg-[#0D9488] text-white shadow-sm" : "bg-white border border-[#E2E8F0] text-[#0F172A] hover:bg-[#F0FDFA]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mock Tests List */}
        <div className="flex flex-col gap-3">
          {filteredTests.map((test) => (
            <div key={test.id} className="flex flex-col sm:flex-row sm:items-center justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-sm transition-all hover:border-[#0D9488]/50 hover:bg-white gap-4">
              <div className="flex flex-col">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0D9488] mb-0.5">
                  {test.category} • {test.level}
                </span>
                <h3 className="text-lg font-bold tracking-tight text-[#0F172A]">{test.title}</h3>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#475569]">
                <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 shadow-sm flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-[#0D9488]" />
                  {test.questions}
                </span>
                <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 shadow-sm flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                  {test.time}
                </span>
                <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 shadow-sm text-[#0D9488]">
                  {test.marks}
                </span>
              </div>

              <div>
                <Link
                  href="/competition/dashboard"
                  className="btn-pill-primary bg-[#0D9488] hover:bg-[#0F766E] text-white shadow-sm active:scale-95 transition-all text-xs font-bold uppercase tracking-wider px-6 py-2.5 inline-flex items-center gap-1"
                >
                  <span>Start Test</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredTests.length === 0 && (
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-12 text-center text-[#475569]">
            <p className="font-bold text-base mb-1">No mock tests found matching your filter.</p>
            <p className="text-xs font-semibold">Try searching with a different keyword or category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
