"use client";

import { useState } from "react";
import { featuredGroups, popularBrands } from "@/lib/home-data";

export function HomeShowcase() {
  const [groupId, setGroupId] = useState(featuredGroups[0].id);
  const group = featuredGroups.find((item) => item.id === groupId) ?? featuredGroups[0];

  return (
    <section className="mt-8">
      <div className="flex items-center gap-4">
        <span className="h-px flex-1 bg-[#e5e5e5]" />
        <h2 className="text-sm font-semibold tracking-[0.18em] text-[#333]">POPULAR BRANDS</h2>
        <span className="h-px flex-1 bg-[#e5e5e5]" />
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {popularBrands.map((brand) => (
          <li key={brand.word}>
            <div
              title={brand.name}
              className="grid h-[72px] place-items-center rounded-md border border-[#eee] bg-white px-2"
            >
              <span className="text-center text-[13px] font-black tracking-wide" style={{ color: brand.color }}>
                {brand.word}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-end justify-between gap-3">
        <h2 className="flex items-center gap-2 text-base font-bold">
          <span className="h-4 w-1 rounded-full bg-[#ff6a00]" />
          Онцгой бараа
        </h2>
      </div>
      <div role="tablist" aria-label="Онцгой барааны ангилал" className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
        {featuredGroups.map((item) => {
          const selected = item.id === group.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setGroupId(item.id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm ${
                selected ? "bg-[#ffb020] font-semibold text-[#3b2a00]" : "text-[#555] hover:text-[#222]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {group.products.map((item) => (
          <li key={item.id} className="min-w-0">
            <article className="h-full rounded-md bg-white p-2">
              <div
                className="grid aspect-square place-items-center rounded-md text-2xl font-black text-white"
                style={{ backgroundColor: item.tone }}
              >
                {item.shop.slice(0, 1)}
              </div>
              <p className="mt-2 truncate text-[11px] font-semibold text-[#ff6a00]">{item.shop}</p>
              <h3 className="line-clamp-2 min-h-10 text-xs leading-5 text-[#444]">{item.name}</h3>
              <p className="mt-1 text-sm font-bold text-[#222]">{item.price}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
