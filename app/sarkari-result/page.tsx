import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { HomeFooter } from "@/components/layout/home-footer";
import { BackgroundBubbles } from "@/components/layout/background-bubbles";
import { PlatformBackdrop } from "@/components/layout/platform-backdrop";

const latestJobs = [
  { title: "UPSC Civil Services IAS / IFS Prelims 2025 Online Form", date: "22/04/2025" },
  { title: "SSC CGL 2025 Notification Out - Apply Online 15000+ Vacancy", date: "20/04/2025" },
  { title: "Railway RRB NTPC Graduate & Undergraduate Online Form 2025", date: "18/04/2025" },
  { title: "IBPS PO XIV 2025 Recruitment Online Application", date: "15/04/2025" },
  { title: "SBI Clerk Junior Associate 2025 Recruitment Notification", date: "12/04/2025" },
  { title: "UP Police Constable Re-Exam Online Form 2025", date: "10/04/2025" },
  { title: "Bihar Teacher BPSC TRE 4.0 Online Form 2025", date: "08/04/2025" },
];

const admitCards = [
  { title: "UPSC IAS Prelims 2025 Admit Card", date: "25/04/2025" },
  { title: "SSC CHSL 2024 Tier II Admit Card", date: "21/04/2025" },
  { title: "Railway NTPC CBT 1 Admit Card 2025", date: "19/04/2025" },
  { title: "NEET UG 2025 Hall Ticket Download", date: "17/04/2025" },
  { title: "JEE Main 2025 Session 2 Admit Card", date: "14/04/2025" },
  { title: "UP Board 10th & 12th Compartment Admit Card 2025", date: "11/04/2025" },
];

const results = [
  { title: "SSC CGL 2024 Final Result & Marks", date: "26/04/2025" },
  { title: "UPSC Civil Services 2024 Final Result", date: "24/04/2025" },
  { title: "RRB ALP CBT 1 Result 2025 with Score Card", date: "20/04/2025" },
  { title: "IBPS PO 2024 Final Result Scorecard", date: "18/04/2025" },
  { title: "CBSE Board 10th / 12th Result 2025", date: "15/04/2025" },
  { title: "NEET UG 2024 Counselling Seat Allotment Result", date: "10/04/2025" },
];

export default function SarkariResultPage() {
  return (
    <PlatformBackdrop variant="useful-websites">
      <BackgroundBubbles />
      <div className="flex min-h-screen flex-col relative z-10 text-[#0F172A]">
        <Navbar />
        <main className="flex-1 pt-28 pb-12 px-4 max-w-7xl mx-auto w-full">
          {/* Sarkari Result Header Banner */}
          <div className="text-center bg-gradient-to-r from-red-700 via-orange-600 to-red-800 text-white py-6 px-4 rounded-xl shadow-lg border-2 border-yellow-400 mb-6">
            <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-wider drop-shadow-md">
              SARKARI RESULT
            </h1>
            <p className="text-xs sm:text-sm font-bold text-yellow-200 mt-1 uppercase tracking-widest">
              WWW.SARKARIRESULT.COM (Odlix Verified Portal)
            </p>
            <p className="text-[11px] text-white/90 mt-2 font-medium">
              The Trusted Portal for Latest Jobs, Admit Cards, Results, Answer Keys & Syllabus
            </p>
          </div>

          {/* Quick Links Marquee / Bar */}
          <div className="bg-yellow-100 border border-yellow-400 text-red-800 p-2.5 rounded-lg mb-6 text-center text-xs sm:text-sm font-bold shadow-sm overflow-x-auto whitespace-nowrap">
            <span className="inline-block animate-pulse text-red-600 font-extrabold mr-2">🚨 LATEST UPDATES:</span>
            <span className="mx-3 hover:underline cursor-pointer">UPSC IAS 2025 Form Out</span> |
            <span className="mx-3 hover:underline cursor-pointer">SSC CGL 2025 Vacancy Released</span> |
            <span className="mx-3 hover:underline cursor-pointer">RRB NTPC Apply Online</span>
          </div>

          {/* 3 Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Column 1: Latest Jobs */}
            <div className="bg-white border-2 border-red-600 rounded-xl shadow-md overflow-hidden flex flex-col">
              <div className="bg-red-700 text-white py-3 px-4 text-center font-black uppercase text-sm tracking-wider border-b-2 border-red-800">
                🔥 Latest Jobs
              </div>
              <ul className="divide-y divide-gray-200 p-4 space-y-3 flex-1">
                {latestJobs.map((job, idx) => (
                  <li key={idx} className="pb-2">
                    <Link
                      href="#"
                      className="text-xs sm:text-sm font-bold text-blue-700 hover:text-red-600 hover:underline block leading-snug"
                    >
                      {job.title}
                    </Link>
                    <span className="text-[10px] font-semibold text-gray-500 mt-0.5 block">
                      Updated: {job.date}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="p-3 bg-red-50 border-t border-red-200 text-center">
                <Link href="#" className="text-xs font-extrabold text-red-700 uppercase hover:underline">
                  View More Latest Jobs »
                </Link>
              </div>
            </div>

            {/* Column 2: Admit Card */}
            <div className="bg-white border-2 border-blue-600 rounded-xl shadow-md overflow-hidden flex flex-col">
              <div className="bg-blue-700 text-white py-3 px-4 text-center font-black uppercase text-sm tracking-wider border-b-2 border-blue-800">
                🎟️ Admit Card
              </div>
              <ul className="divide-y divide-gray-200 p-4 space-y-3 flex-1">
                {admitCards.map((card, idx) => (
                  <li key={idx} className="pb-2">
                    <Link
                      href="#"
                      className="text-xs sm:text-sm font-bold text-blue-700 hover:text-red-600 hover:underline block leading-snug"
                    >
                      {card.title}
                    </Link>
                    <span className="text-[10px] font-semibold text-gray-500 mt-0.5 block">
                      Released: {card.date}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="p-3 bg-blue-50 border-t border-blue-200 text-center">
                <Link href="#" className="text-xs font-extrabold text-blue-700 uppercase hover:underline">
                  View More Admit Cards »
                </Link>
              </div>
            </div>

            {/* Column 3: Results */}
            <div className="bg-white border-2 border-green-600 rounded-xl shadow-md overflow-hidden flex flex-col">
              <div className="bg-green-700 text-white py-3 px-4 text-center font-black uppercase text-sm tracking-wider border-b-2 border-green-800">
                🏆 Results
              </div>
              <ul className="divide-y divide-gray-200 p-4 space-y-3 flex-1">
                {results.map((res, idx) => (
                  <li key={idx} className="pb-2">
                    <Link
                      href="#"
                      className="text-xs sm:text-sm font-bold text-blue-700 hover:text-red-600 hover:underline block leading-snug"
                    >
                      {res.title}
                    </Link>
                    <span className="text-[10px] font-semibold text-gray-500 mt-0.5 block">
                      Declared: {res.date}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="p-3 bg-green-50 border-t border-green-200 text-center">
                <Link href="#" className="text-xs font-extrabold text-green-700 uppercase hover:underline">
                  View More Results »
                </Link>
              </div>
            </div>
          </div>

          {/* Important Section Bottom Banner */}
          <div className="mt-8 bg-white border border-gray-300 rounded-xl p-6 text-center shadow-sm">
            <h3 className="text-lg font-black text-gray-800 mb-2 uppercase tracking-wide">Odlix Sarkari Result Information Portal</h3>
            <p className="text-xs text-gray-600 max-w-3xl mx-auto leading-relaxed">
              All recruitment notifications, admit cards, syllabus, and results posted here are carefully verified. Candidates are advised to check official websites before final fee payment or application submission.
            </p>
          </div>
        </main>
        <HomeFooter />
      </div>
    </PlatformBackdrop>
  );
}
