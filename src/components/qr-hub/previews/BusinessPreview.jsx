"use client";

import { Icon } from "@iconify/react";
import QRCode from "react-qr-code";
import MobileLayout from "../MobileLayout";
import { useState } from "react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";

export default function BusinessPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { design, content } = data || {};
  const { primaryColor, secondaryColor, logo, cover } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });
  const {
    businessName,
    tagline,
    industry,
    description,
    links = [],
    address,
  } = content || {};

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="flex flex-col h-full bg-page">
            {/* 1. Header Section: Balanced Aspect Ratio */}
            <div className="relative h-44 w-full shrink-0 bg-surface border-b border-border-line">
              {cover ? (
                <>
                  <img
                    src={cover}
                    alt="Cover"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60" />
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-muted/30">
                  <Icon
                    icon="ph:image-square-bold"
                    className="text-3xl text-text-subtle"
                  />
                  <span className="text-[10px] uppercase font-bold tracking-widest text-text-subtle">
                    No Cover Image
                  </span>
                </div>
              )}
            </div>

            {/* 2. Business Profile: Centered Symmetry */}
            <div className="relative flex flex-col items-center px-6 pb-8">
              {/* Logo: Circular Perfection */}
              <div className="relative -mt-14 mb-4 z-20">
                {logo ? (
                  <div className="w-28 h-28 rounded-full shadow-2xl border-[6px] border-page overflow-hidden bg-surface">
                    <img
                      src={logo}
                      alt="Logo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-28 h-28 rounded-full bg-surface shadow-xl border-[6px] border-page flex items-center justify-center">
                    <Icon
                      icon="ph:briefcase-bold"
                      className="text-4xl text-text-subtle"
                    />
                  </div>
                )}
              </div>

              {/* Identity Stack */}
              <div className="text-center space-y-2 mb-6">
                <h1 className="text-2xl font-bold text-text leading-tight">
                  {businessName || "Business Name"}
                </h1>
                <p className="text-sm text-text-muted italic max-w-[260px] mx-auto">
                  {tagline || "Your business tagline goes here"}
                </p>
                <div
                  className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary"
                  style={{
                    color: palette.primary,
                    backgroundColor: `${palette.primary}15`,
                  }}
                >
                  {industry || "Industry"}
                </div>
              </div>

              {/* Description: Controlled Readability */}
              <p className="text-sm text-text-muted text-center leading-relaxed mb-8 px-2 wrap-break-word whitespace-normal">
                {description ||
                  "Provide a brief description of your services and mission."}
              </p>

              {/* Address: Semantic Surface */}
              {address && (
                <div className="w-full flex items-start gap-4 p-4 rounded-2xl bg-surface border border-border-line mb-8">
                  <div className="p-2 rounded-lg bg-page">
                    <Icon
                      icon="ph:map-pin-bold"
                      className="text-xl"
                      style={{ color: palette.primary }}
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-tighter text-text-subtle">
                      Location
                    </span>
                    <span className="text-sm text-text font-medium">
                      {address}
                    </span>
                  </div>
                </div>
              )}

              {/* Links Grid: Systemic Consistency */}
              <div className="w-full space-y-3">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle mb-4">
                  Quick Links
                </h3>
                {links.length > 0 ? (
                  links.map((link, i) => {
                    const isUrl = link.value?.startsWith("http");
                    const isEmail = link.value?.includes("@");
                    const isPhone = /^\+?[0-9\s-]{7,}$/.test(link.value);

                    let iconName = "ph:link-bold";
                    if (isUrl) iconName = "ph:globe-bold";
                    if (isEmail) iconName = "ph:envelope-simple-bold";
                    if (isPhone) iconName = "ph:phone-bold";

                    return (
                      <a
                        key={i}
                        href={
                          isEmail
                            ? `mailto:${link.value}`
                            : isPhone
                              ? `tel:${link.value}`
                              : link.value
                        }
                        target={isUrl ? "_blank" : "_self"}
                        className="flex items-center justify-between p-3 rounded-xl bg-surface border border-border-line hover:border-primary/50 transition-all group"
                      >
                        <div className="flex items-center gap-4 overflow-hidden">
                          <div className="w-10 h-10 shrink-0 rounded-lg flex items-center justify-center bg-page group-hover:bg-primary/5 transition-colors">
                            <Icon
                              icon={iconName}
                              className="text-xl"
                              style={{ color: palette.primary }}
                            />
                          </div>
                          <div className="flex flex-col overflow-hidden">
                            <span className="text-sm font-bold text-text truncate">
                              {link.label || "Link"}
                            </span>
                            <span className="text-xs text-text-muted truncate">
                              {link.value}
                            </span>
                          </div>
                        </div>
                        <Icon
                          icon="ph:caret-right-bold"
                          className="text-text-subtle group-hover:text-primary transition-colors"
                        />
                      </a>
                    );
                  })
                ) : (
                  <div className="py-8 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center opacity-40">
                    <Icon icon="ph:link-break-bold" className="text-2xl mb-2" />
                    <span className="text-xs font-medium">
                      No links provided
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* QR Tab: Symmetrical Alignment */
          <div className="flex flex-col items-center justify-center h-full p-8">
            <div className="w-full bg-surface border border-border-strong rounded-[32px] p-8 shadow-xl flex flex-col items-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-page border border-border-line">
                <Icon
                  icon="ph:qr-code-bold"
                  className="text-3xl"
                  style={{ color: palette.primary }}
                />
              </div>
              <h2 className="text-xl font-bold text-text mb-2">
                Connect Digitally
              </h2>
              <p className="text-sm text-text-muted text-center mb-8">
                Scan to view business profile and links
              </p>

              <div className="p-4 bg-white rounded-2xl border border-border shadow-inner">
                {qrValue ? (
                  <QRCode value={qrValue} size={200} />
                ) : (
                  <div className="w-[200px] h-[200px] flex items-center justify-center bg-muted/20">
                    <span className="text-xs text-text-subtle italic text-center px-4">
                      Required fields missing for QR
                    </span>
                  </div>
                )}
              </div>

              <p className="mt-8 text-[10px] font-bold uppercase tracking-widest text-text-subtle">
                Business Identity System
              </p>
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}
