"use client";

import React, { useState } from "react";
import QRCode from "react-qr-code";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";
import QrDesignCTA from "./QrDesignCTA";

export default function SocialLinksPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { design, content } = data || {};
  const { primaryColor, secondaryColor } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });
  const { title, description, images = [], links = [] } = content || {};

  const getLinkIcon = (url) => {
    if (!url) return "ph:link-bold";
    const domain = url.toLowerCase();
    if (domain.includes("instagram")) return "ph:instagram-logo-bold";
    if (domain.includes("twitter") || domain.includes("x.com"))
      return "ph:twitter-logo-bold";
    if (domain.includes("facebook")) return "ph:facebook-logo-bold";
    if (domain.includes("linkedin")) return "ph:linkedin-logo-bold";
    if (domain.includes("youtube")) return "ph:youtube-logo-bold";
    if (domain.includes("tiktok")) return "ph:tiktok-logo-bold";
    if (domain.includes("spotify")) return "ph:spotify-logo-bold";
    if (domain.includes("github")) return "ph:github-logo-bold";
    if (domain.includes("telegram")) return "ph:telegram-logo-bold";
    if (domain.includes("whatsapp")) return "ph:whatsapp-logo-bold";
    return "ph:link-bold";
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="relative flex flex-col h-full bg-page p-6 overflow-y-auto scrollbar-hide">
            {/* 1. Identity Header: Symmetrical Anchor */}
            <div className="flex flex-col items-center text-center mb-8 pt-4">
              <div
                className="w-24 h-24 rounded-4xl flex items-center justify-center text-white shadow-2xl relative overflow-hidden mb-4"
                style={{
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                }}
              >
                <div className="absolute inset-0 bg-white/10 backdrop-blur-xl" />
                <Icon
                  icon="ph:users-three-bold"
                  className="text-4xl relative z-10"
                />
              </div>
              <h2 className="text-2xl font-black text-text leading-tight">
                {title || "Social Profile"}
              </h2>
              {description && (
                <p className="text-sm text-text-muted mt-2 leading-relaxed max-w-[240px] mx-auto">
                  {description}
                </p>
              )}
            </div>

            {/* 2. Stats Grid: Grid Symmetry Doctrine */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                {
                  label: "Links",
                  value: links.length || 0,
                  icon: "ph:link-bold",
                },
                {
                  label: "Photos",
                  value: images.length || 0,
                  icon: "ph:image-bold",
                },
                {
                  label: "Reach",
                  value: `${Math.max(links.length * 120, 240)}+`,
                  icon: "ph:chart-line-up-bold",
                },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-surface border border-border-line rounded-2xl p-3 flex flex-col items-center gap-1 shadow-sm"
                >
                  <Icon
                    icon={stat.icon}
                    className="text-lg"
                    style={{ color: palette.primary }}
                  />
                  <span className="text-base font-black text-text leading-none">
                    {stat.value}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-text-subtle">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* 3. Media Gallery: Controlled Aspect Ratios */}
            {images.length > 0 && (
              <div className="mb-8">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle mb-4 px-1">
                  Highlights
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {images.map(
                    (src, idx) =>
                      src && (
                        <div
                          key={idx}
                          className="relative aspect-square rounded-2xl overflow-hidden shadow-md border border-border-line bg-surface group"
                        >
                          <img
                            src={src}
                            className="w-full h-full object-cover transition-transform group-hover:scale-110"
                            alt={`Gallery ${idx}`}
                          />
                          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                        </div>
                      ),
                  )}
                </div>
              </div>
            )}

            {/* 4. Social Links: Action Block Hierarchy */}
            <div className="space-y-3 pb-8">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle mb-4 px-1">
                Connect
              </h3>
              {links.length > 0 ? (
                links.map(
                  (link, i) =>
                    link.url && (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-14 w-full items-center justify-between px-4 bg-surface border border-border-line rounded-2xl shadow-sm transition-all hover:border-primary/30 hover:shadow-md active:scale-[0.98]"
                      >
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${palette.primary}15` }}
                          >
                            <Icon
                              icon={getLinkIcon(link.url)}
                              className="text-xl"
                              style={{ color: palette.primary }}
                            />
                          </div>
                          <span className="text-sm font-bold text-text truncate">
                            {link.label || "Social Link"}
                          </span>
                        </div>
                        <Icon
                          icon="ph:arrow-up-right-bold"
                          className="text-text-subtle group-hover:text-primary transition-colors"
                        />
                      </a>
                    ),
                )
              ) : (
                <div className="rounded-2xl border-2 border-dashed border-border-line py-8 flex flex-col items-center justify-center opacity-40">
                  <Icon icon="ph:link-break-bold" className="text-3xl mb-2" />
                  <p className="text-xs font-bold uppercase tracking-widest">
                    No Links Added
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* 5. QR Code Tab: Perfect Center Alignment */
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-page border border-border-line shadow-sm"
                style={{ color: palette.primary }}
              >
                <Icon icon="ph:users-three-bold" className="text-3xl" />
              </div>

              <h3 className="text-xl font-black text-text mb-2">
                Social Connect
              </h3>
              <p className="text-sm text-text-muted mb-8 max-w-[210px] mx-auto leading-relaxed">
                Scan to instantly access all social channels and media galleries
              </p>

              <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner mb-8">
                <QRCode
                  value={qrValue || "https://social.connect"}
                  size={180}
                  level="H"
                />
              </div>

              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle mb-6">
                Verified Linktree 2026
              </p>

              <QrDesignCTA primaryColor={palette.primary} />
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}
