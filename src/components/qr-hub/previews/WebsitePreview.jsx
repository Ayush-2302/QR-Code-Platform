"use client";

import React, { useState } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";
import QrDesignCTA from "./QrDesignCTA";

export default function WebsitePreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");  
  const { content, design } = data || {};
  const { url } = content || {};
  const { primaryColor, secondaryColor, logo } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });

  const isReady =
    url && (url.startsWith("http://") || url.startsWith("https://"));

  const getDomainName = (url) => {
    if (!url) return "example.com";
    try {
      const domain = new URL(url).hostname;
      return domain.replace("www.", "");
    } catch (e) {
      return url;
    }
  };

  const domainName = getDomainName(url);

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      {/* 1. Global Symmetry Tab Navigation */}
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="relative flex flex-col h-full bg-page p-6">
            {/* 2. Brand Identity Header */}
            <div className="flex flex-col items-center pt-8 pb-10">
              <div className="relative group">
                <div className="w-24 h-24 rounded-4xl flex items-center justify-center shadow-2xl transition-transform group-hover:scale-105 bg-surface border border-border-line overflow-hidden relative">
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary || palette.primary})`,
                    }}
                  />
                  <div className="absolute inset-0 backdrop-blur-3xl" />

                  {logo ? (
                    <img
                      src={logo}
                      alt="Logo"
                      className="w-full h-full object-contain p-4 relative z-10"
                    />
                  ) : (
                    <Icon
                      icon="ph:globe-hemisphere-west-fill"
                      className="text-4xl relative z-10"
                      style={{ color: palette.primary }}
                    />
                  )}
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-surface rounded-full flex items-center justify-center shadow-lg border-4 border-page">
                  <Icon
                    icon="ph:link-bold"
                    className="text-xl"
                    style={{ color: palette.primary }}
                  />
                </div>
              </div>
            </div>

            {/* 3. URL Info Stack: Rigid Vertical Rhythm */}
            <div className="flex-1 flex flex-col gap-6">
              <div className="text-center">
                <h2 className="text-2xl font-black text-text mb-1">
                  Web Destination
                </h2>
                <p className="text-sm text-text-muted">
                  Secure external redirect link
                </p>
              </div>

              {/* URL Display Block */}
              <div className="bg-surface border border-border-line rounded-2xl p-5 shadow-sm">
                <p className="text-[10px] font-black text-text-subtle uppercase tracking-[0.2em] mb-3">
                  Destination URL
                </p>
                <p className="text-sm font-mono font-bold text-text break-all leading-relaxed">
                  {url || "https://your-website.com"}
                </p>
              </div>

              {/* Domain Metadata Block */}
              <div className="bg-muted/30 border border-border-line rounded-2xl p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center shrink-0 shadow-sm">
                  <Icon
                    icon="ph:globe-bold"
                    className="text-xl"
                    style={{ color: palette.primary }}
                  />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] font-black text-text-subtle uppercase tracking-widest leading-none mb-1">
                    Verified Domain
                  </span>
                  <span className="text-sm font-bold text-text truncate">
                    {domainName}
                  </span>
                </div>
              </div>

              {/* Action Anchor: Fixed Visual Weight */}
              <div className="mt-auto pt-4">
                {isReady ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl font-bold text-white shadow-lg active:scale-[0.98] transition-all"
                    style={{ backgroundColor: palette.primary }}
                  >
                    <Icon icon="ph:arrow-square-out-bold" className="text-xl" />
                    Open Website
                  </a>
                ) : (
                  <div className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl font-bold text-text-subtle bg-muted border border-border-line cursor-not-allowed">
                    <Icon icon="ph:warning-circle-bold" className="text-xl" />
                    Awaiting Valid URL
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* 4. QR Code Tab: Symmetrical Alignment Fix */
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-page border border-border-line shadow-sm overflow-hidden">
                {logo ? (
                  <img
                    src={logo}
                    alt="Logo"
                    className="w-full h-full object-contain p-3"
                  />
                ) : (
                  <Icon
                    icon="ph:globe-bold"
                    className="text-3xl"
                    style={{ color: palette.primary }}
                  />
                )}
              </div>

              <h3 className="text-xl font-black text-text mb-2">Web Access</h3>
              <p className="text-sm text-text-muted mb-8 max-w-[210px] mx-auto leading-relaxed">
                Scan to instantly redirect your mobile browser to this
                destination
              </p>

              <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner mb-8">
                {qrValue ? (
                  <QRCode value={qrValue} size={180} level="H" />
                ) : (
                  <div className="w-[180px] h-[180px] flex items-center justify-center bg-muted/20 italic text-xs text-text-subtle">
                    Awaiting URL...
                  </div>
                )}
              </div>

              <QrDesignCTA primaryColor={palette.primary} />

              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle mb-2">
                Secure WebConnect 2026
              </p>
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}
