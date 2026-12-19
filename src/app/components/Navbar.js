"use client";

import { useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("SIETCH");

  const links = [
    { name: "SIETCH", href: "#dashboard", symbol: "⌂" },
    { name: "SPICE LEDGER", href: "#tasks", symbol: "✧" },
    { name: "THE MENTAT", href: "#ai-planner", symbol: "◈" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#120d08]/95 border-b border-[#4a3418] backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <div className="min-h-[82px] flex flex-wrap items-center justify-between gap-4">

          {/* BRAND */}
          <a
            href="#dashboard"
            onClick={() => setActive("SIETCH")}
            className="flex items-center gap-3 group"
          >
            <div className="w-12 h-12 border border-[#d9a441] rotate-45 flex items-center justify-center shadow-[0_0_18px_#d9a44140]">
              <span className="-rotate-45 text-3xl text-[#f0c36a]">
                ✦
              </span>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl font-serif tracking-[3px] text-[#f3e3c3]">
                ARRAKIS ALMANAC
              </h2>

              <p className="text-[9px] tracking-[4px] text-[#c39a5b] mt-1">
                KEEPERS OF THE DESERT KNOWLEDGE
              </p>
            </div>
          </a>

          {/* NAVIGATION */}
          <div className="flex items-center gap-1 md:gap-3 flex-wrap">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActive(link.name)}
                className={`px-3 py-3 rounded-lg text-[10px] md:text-xs tracking-[1.5px] transition-all flex items-center gap-2 ${
                  active === link.name
                    ? "bg-[#2e1f0e] text-[#f0c36a] border border-[#8a5f2a]"
                    : "text-[#a8926f] hover:text-[#f3d9a0] hover:bg-[#1c140b]"
                }`}
              >
                <span className="text-base">{link.symbol}</span>
                {link.name}
              </a>
            ))}
          </div>

          {/* SYSTEM STATUS */}
          <div className="hidden lg:flex items-center gap-3 border-l border-[#4a3418] pl-5">
            <span className="w-2 h-2 rounded-full bg-[#e8742f] shadow-[0_0_12px_#e8742f] animate-pulse" />

            <div>
              <p className="text-[9px] tracking-[2px] text-[#e8a05a]">
                SPICE FLOWING
              </p>

              <p className="text-[9px] tracking-widest text-[#80694a]">
                DESERT MODE
              </p>
            </div>
          </div>

        </div>

        {/* DECORATIVE BOTTOM LINE */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#d9a441] to-transparent opacity-50" />

      </div>
    </nav>
  );
}