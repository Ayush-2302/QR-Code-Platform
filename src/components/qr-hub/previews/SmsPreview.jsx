"use client";

import React, { useState } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";
import QrDesignCTA from "./QrDesignCTA";

export default function SmsPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { design, content } = data || {};
  const { phone, message } = content || {};

  const palette = buildPalette(design);

  const encodedMsg = message ? encodeURIComponent(message) : "";
  const smsUrl = phone ? `sms:${phone}?body=${encodedMsg}` : "#";

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      {/* 1. Global Symmetry Tab Navigation */}
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="relative flex flex-col h-full bg-page p-6">
            {/* 2. Brand Identity Section */}
            <div className="flex flex-col items-center pt-8 pb-10">
              <div className="relative group">
                <div
                  className="w-24 h-24 rounded-4xl flex items-center justify-center shadow-2xl transition-transform group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${palette.primary}, ${palette.primaryHover})`,
                  }}
                >
                  <Icon
                    icon="ph:chat-circle-dots-fill"
                    className="text-4xl text-white"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-surface rounded-full flex items-center justify-center shadow-lg border-4 border-page">
                  <Icon
                    icon="ph:paper-plane-tilt-bold"
                    className="text-xl"
                    style={{ color: palette.primary }}
                  />
                </div>
              </div>
            </div>

            {/* 3. Message Configuration: Rigid Vertical Rhythm */}
            <div className="flex-1 flex flex-col gap-6">
              <div className="text-center">
                <h2 className="text-2xl font-black text-text mb-1">
                  Direct SMS
                </h2>
                <p className="text-sm text-text-muted">
                  Instant communication link
                </p>
              </div>

              {/* Phone Block */}
              <div className="bg-surface border border-border-line rounded-2xl p-5 shadow-sm">
                <p className="text-[10px] font-black text-text-subtle uppercase tracking-[0.2em] mb-3">
                  Recipient Number
                </p>
                <p className="text-xl font-mono font-bold text-text tracking-tighter">
                  {phone || "+91 0000000000"}
                </p>
              </div>

              {/* Message Block */}
              {message && (
                <div className="bg-surface border border-border-line rounded-2xl p-5 shadow-sm relative overflow-hidden">
                  <div
                    className="absolute top-0 left-0 w-1 h-full"
                    style={{ backgroundColor: palette.primary }}
                  />
                  <p className="text-[10px] font-black text-text-subtle uppercase tracking-[0.2em] mb-3">
                    Auto-fill Message
                  </p>
                  <p className="text-sm text-text-muted italic leading-relaxed">
                    "{message}"
                  </p>
                </div>
              )}

              {/* Action Anchor: Visual Weight Anchor */}
              <div className="mt-auto pt-4">
                <a
                  href={smsUrl}
                  target="_parent"
                  className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl font-bold text-white shadow-lg active:scale-[0.98] transition-all"
                  style={{ backgroundColor: palette.primary }}
                >
                  <Icon icon="ph:chat-circle-bold" className="text-xl" />
                  Open SMS App
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* 4. QR Tab: Symmetrical Alignment Fix */
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-page border border-border-line shadow-sm"
                style={{ color: palette.primary }}
              >
                <Icon icon="ph:chat-circle-dots-bold" className="text-3xl" />
              </div>

              <h3 className="text-xl font-black text-text mb-2">
                Message Scan
              </h3>
              <p className="text-sm text-text-muted mb-8 max-w-[210px] mx-auto leading-relaxed">
                Scan to instantly draft this pre-filled message on your device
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

              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle mb-4">
                SMS Verified Connect
              </p>

              <QrDesignCTA primaryColor={palette.primary} />
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}
