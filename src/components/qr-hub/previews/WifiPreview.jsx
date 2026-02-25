"use client";

import React, { useState } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";
import QrDesignCTA from "./QrDesignCTA";

export default function WifiPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { design, content } = data || {};
  const { primaryColor, secondaryColor } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });

  const { ssid, encryption, password, hidden } = content || {};

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      {/* 1. Global Symmetry Tab Navigation */}
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="relative flex flex-col h-full bg-page p-6 overflow-y-auto scrollbar-hide">
            {/* 2. Identity Header: Symmetrical Anchor */}
            <div className="flex flex-col items-center text-center mb-8 pt-8">
              <div
                className="w-24 h-24 rounded-4xl flex items-center justify-center text-white shadow-2xl relative overflow-hidden mb-6"
                style={{
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary || palette.primary})`,
                }}
              >
                <div className="absolute inset-0 bg-white/10 backdrop-blur-xl" />
                <Icon
                  icon="ph:wifi-high-bold"
                  className="text-5xl relative z-10"
                />
              </div>
              <h2 className="text-2xl font-black text-text leading-tight">
                Join Wi-Fi
              </h2>
              <p className="text-sm text-text-muted mt-2 leading-relaxed max-w-[240px] mx-auto">
                Connect to the local network using the credentials below.
              </p>
            </div>

            {/* 3. Credentials Stack: Rigid Vertical Rhythm */}
            <div className="space-y-4">
              {/* SSID Block */}
              <div className="bg-surface border border-border-line rounded-2xl p-5 shadow-sm">
                <p className="text-[10px] font-black text-text-subtle uppercase tracking-[0.2em] mb-2">
                  Network Name (SSID)
                </p>
                <p className="text-lg font-mono font-bold text-text break-all">
                  {ssid || "My_Network_SSID"}
                </p>
              </div>

              {/* Password Block */}
              <div className="bg-surface border border-border-line rounded-2xl p-5 shadow-sm group relative">
                <p className="text-[10px] font-black text-text-subtle uppercase tracking-[0.2em] mb-2">
                  Network Password
                </p>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xl font-mono font-bold text-text truncate">
                    {password || "••••••••"}
                  </p>
                  <button
                    onClick={() =>
                      navigator.clipboard.writeText(password || "")
                    }
                    className="shrink-0 w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-text-muted hover:bg-primary/10 hover:text-primary transition-all active:scale-90"
                  >
                    <Icon icon="ph:copy-bold" className="text-lg" />
                  </button>
                </div>
              </div>

              {/* Meta Grid: Symmetrical Metadata */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface border border-border-line rounded-2xl p-4 flex flex-col items-center gap-1 shadow-sm">
                  <span className="text-[10px] font-black uppercase tracking-widest text-text-subtle">
                    Security
                  </span>
                  <span className="text-sm font-bold text-text">
                    {encryption || "WPA2"}
                  </span>
                </div>
                <div className="bg-surface border border-border-line rounded-2xl p-4 flex flex-col items-center gap-1 shadow-sm">
                  <span className="text-[10px] font-black uppercase tracking-widest text-text-subtle">
                    Hidden
                  </span>
                  <span className="text-sm font-bold text-text">
                    {hidden ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-8 pb-4 text-center">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle">
                Secure Network Access 2026
              </p>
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
                    icon="ph:wifi-high-bold"
                    className="text-3xl"
                    style={{ color: palette.primary }}
                  />
                )}
              </div>

              <h3 className="text-xl font-black text-text mb-2">
                Scan to Connect
              </h3>
              <p className="text-sm text-text-muted mb-8 max-w-[210px] mx-auto leading-relaxed">
                Scan this code with another device to join the network instantly
              </p>

              <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner mb-8">
                {qrValue ? (
                  <QRCode value={qrValue} size={180} level="H" />
                ) : (
                  <div className="w-[180px] h-[180px] flex items-center justify-center bg-muted/20 italic text-xs text-text-subtle">
                    Awaiting config...
                  </div>
                )}
              </div>

              <QrDesignCTA primaryColor={palette.primary} />

              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle">
                Wi-Fi Link Verified
              </p>
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}
