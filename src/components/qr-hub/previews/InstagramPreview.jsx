"use client";

import React, { useState } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";

export default function InstagramPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { content } = data || {};
  const { username, description } = content || {};

  // Ensure a QR value is available when this component is rendered
  // directly (e.g. /view/[id]) where parent may only pass `data`.
  const resolvedQrValue =
    qrValue || data?.qrUrl || content?.qrValue || data?.data?.qrValue || null;

  const instagramUrl = username
    ? `https://instagram.com/${username.replace("@", "")}`
    : "#";

  const igGradient =
    "linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)";

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      {/* 1. Systemic Tab Navigation */}
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="relative flex flex-col h-full bg-page">
            {/* 2. Brand Header: Symmetrical Anchor */}
            <div
              className="w-full h-48 flex items-center justify-center shrink-0"
              style={{ background: igGradient }}
            >
              <h1 className="text-white text-3xl font-black tracking-tight drop-shadow-lg">
                Instagram
              </h1>
            </div>

            {/* 3. Content Body: Rigid Gutter System */}
            <div className="relative z-10 flex-1 px-6 -mt-12">
              <div className="bg-surface rounded-4xl p-8 shadow-2xl border border-border-strong flex flex-col items-center text-center">
                {/* Avatar: Precision Ring Geometry */}
                <div
                  className="w-24 h-24 rounded-full p-0.75 mb-6 shadow-xl"
                  style={{ background: igGradient }}
                >
                  <div className="w-full h-full rounded-full flex items-center justify-center bg-surface border-2 border-surface overflow-hidden">
                    <Icon
                      icon="ph:instagram-logo-fill"
                      className="text-4xl text-text"
                    />
                  </div>
                </div>

                {/* Identity Stack */}
                <div className="space-y-2 mb-8">
                  <h2 className="text-2xl font-black text-text leading-none">
                    @{username || "username"}
                  </h2>
                  <p className="text-sm text-text-muted ">
                    {description ||
                      "Join our community for daily updates and creative inspiration."}
                  </p>
                </div>

                {/* Action Anchor: Standardized CTA Height */}
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full h-14 items-center justify-center rounded-2xl font-bold text-white shadow-lg transition-all active:scale-[0.98]"
                  style={{ background: igGradient }}
                >
                  Follow Profile
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* 4. QR Tab: Structural Symmetry */
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            {resolvedQrValue ? (
              <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: igGradient }}
                >
                  <Icon
                    icon="ph:instagram-logo-bold"
                    className="text-3xl text-white"
                  />
                </div>

                <h3 className="text-xl font-bold text-text mb-2">
                  Scan to Follow
                </h3>
                <p className="text-sm text-text-muted mb-8 px-4 ">
                  Open your camera to instantly view this Instagram profile.
                </p>

                <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner">
                  <QRCode value={resolvedQrValue} size={200} />
                </div>

                <p className="mt-8 text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle">
                  Verified Social QR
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
                  Complete setup to generate QR
                </p>
              </div>
            )}
          </div>
        )}
      </MobileLayout>
    </div>
  );
}
