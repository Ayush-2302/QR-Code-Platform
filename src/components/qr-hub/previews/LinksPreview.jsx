"use client";

import React, { useState } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";
import QrDesignCTA from "./QrDesignCTA";

export default function LinksPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { design, content } = data || {};
  const { primaryColor, secondaryColor } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });
  const {
    title = "My Links",
    description = "Check out these links below.",
    links = [],
    logo,
  } = content || {};

  const getLinkIcon = (url) => {
    if (!url) return "ph:link-bold";
    const domain = url.toLowerCase();
    const icons = {
      instagram: "ph:instagram-logo-bold",
      twitter: "ph:twitter-logo-bold",
      facebook: "ph:facebook-logo-bold",
      linkedin: "ph:linkedin-logo-bold",
      youtube: "ph:youtube-logo-bold",
      tiktok: "ph:tiktok-logo-bold",
      spotify: "ph:spotify-logo-bold",
      github: "ph:github-logo-bold",
      telegram: "ph:telegram-logo-bold",
      whatsapp: "ph:whatsapp-logo-bold",
      "mailto:": "ph:envelope-bold",
      "tel:": "ph:phone-bold",
      maps: "ph:map-pin-bold",
    };
    const key = Object.keys(icons).find((k) => domain.includes(k));
    return icons[key] || "ph:link-bold";
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="flex flex-col h-full bg-page">
            {/* 1. Identity Header: Symmetrical Center Anchor */}
            <div className="relative flex flex-col items-center px-6 pt-16 pb-8 border-b border-border-line bg-surface/30">
              <div className="relative mb-6">
                {logo ? (
                  <div className="w-28 h-28 rounded-full border-[6px] border-page shadow-2xl overflow-hidden bg-surface">
                    <img
                      src={logo}
                      className="w-full h-full object-cover"
                      alt="Profile"
                    />
                  </div>
                ) : (
                  <div className="w-28 h-28 rounded-full bg-surface border-[6px] border-page shadow-2xl flex items-center justify-center">
                    <Icon
                      icon="ph:user-bold"
                      className="text-4xl text-text-subtle"
                    />
                  </div>
                )}
                {/* Verified Anchor */}
                <div className="absolute bottom-1 right-1 w-8 h-8 bg-page rounded-full flex items-center justify-center shadow-lg border-2 border-border-line">
                  <Icon
                    icon="ph:check-circle-fill"
                    className="text-xl"
                    style={{ color: palette.primary }}
                  />
                </div>
              </div>

              <h2 className="text-2xl font-black text-text text-center mb-2 leading-tight">
                {title}
              </h2>
              <p className="text-sm text-text-muted text-center max-w-[260px] leading-relaxed">
                {description}
              </p>
            </div>

            {/* 2. Symmetrical Link List */}
            <div className="flex-1 p-6 space-y-4 overflow-y-auto scrollbar-hide">
              {links?.length > 0 ? (
                links.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-surface border border-border-line rounded-2xl shadow-sm hover:shadow-md hover:border-primary/30 transition-all active:scale-[0.98] group"
                  >
                    <div className="flex items-center gap-4 overflow-hidden">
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
                        {link.label || link.url}
                      </span>
                    </div>
                    <Icon
                      icon="ph:caret-right-bold"
                      className="text-text-subtle group-hover:text-text transition-colors"
                    />
                  </a>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-20 opacity-40">
                  <Icon icon="ph:link-break-bold" className="text-4xl mb-4" />
                  <p className="text-xs font-bold uppercase tracking-widest">
                    No Links Configured
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* 3. QR Tab: Component Symmetry */
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            {qrValue ? (
              <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${palette.primary}10` }}
                >
                  <Icon
                    icon="ph:broadcast-bold"
                    className="text-3xl"
                    style={{ color: palette.primary }}
                  />
                </div>
                <h3 className="text-xl font-bold text-text mb-1">
                  Digital Directory
                </h3>
                <p className="text-sm text-text-muted mb-8">
                  Scan to view all available channels
                </p>

                <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner mb-6">
                  <QRCode value={qrValue} size={200} />
                </div>

                <QrDesignCTA primaryColor={palette.primary} />

                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle">
                  Link System Verified
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 opacity-40">
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                  <Icon
                    icon="ph:qr-code-light"
                    className="text-4xl text-text-subtle"
                  />
                </div>
                <p className="text-text-muted text-sm font-medium">
                  Add content to generate QR
                </p>
              </div>
            )}
          </div>
        )}
      </MobileLayout>
    </div>
  );
}
