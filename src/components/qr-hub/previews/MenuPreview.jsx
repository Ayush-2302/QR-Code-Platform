"use client";

import React, { useState } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";

export default function MenuPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { design, content } = data || {};
  const { primaryColor, secondaryColor } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });

  const {
    name = "Restaurant Name",
    description = "Delicious food serving you since 1990",
    image,
    categories = [],
    cta,
    ctaUrl,
  } = content || {};

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      {/* Systemic Tab Navigation */}
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="relative flex flex-col h-full bg-page">
            {/* 1. Header Hero: Symmetrical Anchor */}
            <div className="relative h-64 shrink-0 overflow-hidden">
              {image ? (
                <>
                  <img
                    src={image}
                    className="w-full h-full object-cover"
                    alt={name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </>
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary || palette.primary})`,
                  }}
                >
                  <Icon
                    icon="ph:cook-pot-bold"
                    className="text-6xl text-white/40"
                  />
                </div>
              )}

              {/* Identity Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h1 className="text-3xl font-black mb-1 drop-shadow-md leading-tight">
                  {name}
                </h1>
                <p className="text-sm opacity-90 line-clamp-2 leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Status Badges: Grid Symmetry */}
              <div className="absolute top-4 right-4 flex gap-2">
                <div className="bg-white/20 backdrop-blur-md rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white flex items-center gap-1 border border-white/20">
                  <Icon icon="ph:star-fill" className="text-yellow-400" />
                  4.8
                </div>
                <div className="bg-white/20 backdrop-blur-md rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white border border-white/20">
                  30-45 MIN
                </div>
              </div>
            </div>

            {/* 2. Menu Content: Rigid List Discipline */}
            <div className="flex-1 overflow-y-auto p-6 pb-28 scrollbar-hide">
              {categories?.length > 0 ? (
                categories.map((cat, i) => (
                  <div key={i} className="mb-10">
                    {/* Category Divider */}
                    <div className="flex items-center gap-4 mb-6">
                      <h2
                        className="font-black text-xs uppercase tracking-[0.2em] whitespace-nowrap"
                        style={{ color: palette.primary }}
                      >
                        {cat.name}
                      </h2>
                      <div className="h-px flex-1 bg-border-line" />
                    </div>

                    <div className="flex flex-col gap-4">
                      {cat.items?.map((item, j) => (
                        <div
                          key={j}
                          className="bg-surface border border-border-line rounded-2xl p-4 shadow-sm transition-all hover:shadow-md"
                        >
                          <div className="flex justify-between items-start gap-4">
                            <div className="flex-1 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-bold text-text leading-none">
                                  {item.name}
                                </h3>
                                {item.vegetarian && (
                                  <div className="w-3 h-3 border border-green-600 flex items-center justify-center rounded-[2px] p-0.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                                  </div>
                                )}
                                {item.popular && (
                                  <span
                                    className="bg-primary/10 text-primary text-[10px] font-black px-2 py-0.5 rounded-full uppercase"
                                    style={{
                                      color: palette.primary,
                                      backgroundColor: `${palette.primary}15`,
                                    }}
                                  >
                                    Popular
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
                                {item.description}
                              </p>
                            </div>
                            <span className="font-black text-text tabular-nums">
                              {item.price}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-20 opacity-40">
                  <Icon icon="ph:bowl-food-bold" className="text-5xl mb-4" />
                  <p className="text-xs font-bold uppercase tracking-widest">
                    No Menu Items
                  </p>
                </div>
              )}
            </div>

            {/* 3. Floating Action: Symmetrical Anchor */}
            {ctaUrl && (
              <div className="absolute bottom-0 left-0 right-0 bg-surface/95 backdrop-blur-md border-t border-border-line p-4 z-30">
                <a
                  href={ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl font-bold text-white shadow-lg active:scale-[0.98] transition-all"
                  style={{ backgroundColor: palette.primary }}
                >
                  <Icon icon="ph:shopping-cart-bold" className="text-xl" />
                  {cta || "Order Now"}
                </a>
              </div>
            )}
          </div>
        ) : (
          /* 4. QR Tab: Symmetrical Center-Focus */
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-page border border-border-line"
                style={{ color: palette.primary }}
              >
                <Icon icon="ph:cook-pot-bold" className="text-3xl" />
              </div>

              <h3 className="text-xl font-black text-text mb-2">
                Scan to Order
              </h3>
              <p className="text-sm text-text-muted mb-8 max-w-[210px] mx-auto">
                View our digital menu and place your order instantly
              </p>

              <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner mb-8">
                <QRCode
                  value={qrValue || "https://menu.connect"}
                  size={180}
                  level="H"
                />
              </div>

              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle">
                Verified Menu System
              </p>
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}
