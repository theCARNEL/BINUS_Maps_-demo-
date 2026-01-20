"use client";
import dynamic from "next/dynamic";
import { useState } from "react"; // Tambahkan useState
import { BINUS_LOCATIONS } from "../lib/campusData";

const DynamicBinusMap = dynamic(() => import("../components/BinusMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-gray-100 flex items-center justify-center">
      Memuat Peta...
    </div>
  ),
});

export default function HomePage() {
  // State untuk menyimpan lokasi yang dipilih
  const [selectedPos, setSelectedPos] = useState<number[] | null>(null);

  return (
    <main className="flex h-screen w-full overflow-hidden bg-white">
      <aside className="w-[400px] h-full border-r border-gray-200 shadow-xl flex flex-col z-20 bg-white">
        <div className="p-6 bg-blue-800 text-white">
          <h1 className="text-2xl font-black">BINUS Map</h1>
          <p className="text-xs opacity-75 mt-1 font-medium">
            Software Engineering Project
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] px-1">
            Lokasi Kampus
          </h2>

          {BINUS_LOCATIONS.map((campus, index) => (
            <div
              key={index}
              // Tambahkan fungsi onClick di sini
              onClick={() => setSelectedPos(campus.position)}
              className="p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-md transition-all cursor-pointer group"
            >
              <h3 className="font-bold text-gray-800 group-hover:text-blue-700">
                {campus.name}
              </h3>
              <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                {campus.address}
              </p>
              <div className="mt-3 flex items-center text-blue-600 text-[10px] font-bold uppercase">
                <span>Lihat di Peta &gt;</span>
              </div>
            </div>
          ))}
        </div>
      </aside>

      <section className="flex-1 h-full relative">
        {/* Kirim state selectedPos ke komponen Peta */}
        <DynamicBinusMap targetPosition={selectedPos} />
      </section>
    </main>
  );
}
