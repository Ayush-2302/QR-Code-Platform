"use client";

import React, { useState } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";

export default function FacebookPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { design, content } = data || {};
  const { bgColor } = design || {};
  const { title, description, fbUrl, bgImage, fbLogo } = content || {};

  const backgroundStyle = bgImage
    ? {
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : { backgroundColor: bgColor || "var(--bg-page)" };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      {/* 1. Systemic Tab Navigation */}
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div
            className="relative flex flex-col h-full bg-page"
            style={backgroundStyle}
          >
            {/* 2. Content Container: Symmetrical Gutter System */}
            <div className="relative z-10 p-6 flex flex-col justify-center min-h-full">
              <div className="bg-surface rounded-[24px] shadow-2xl border border-border-strong overflow-hidden flex flex-col">
                {/* Facebook Banner: Semantic Primary */}
                <div className="h-32 bg-primary relative flex items-center justify-center overflow-hidden">
                  <div className="opacity-10 absolute scale-150">
                    <Icon
                      icon="ph:facebook-logo-bold"
                      className="text-9xl text-white"
                    />
                  </div>
                  <Icon
                    icon="ph:facebook-logo-bold"
                    className="text-4xl text-white relative z-10"
                  />
                </div>

                {/* Profile Identity Section */}
                <div className="px-6 pb-8 flex flex-col items-center">
                  {/* Logo: Precision Alignment */}
                  <div className="relative -mt-12 mb-4">
                    <div className="w-24 h-24 rounded-full border-[4px] border-surface bg-surface shadow-lg overflow-hidden flex items-center justify-center">
                      {fbLogo ? (
                        <img
                          src={fbLogo}
                          className="w-full h-full object-cover"
                          alt="Profile"
                        />
                      ) : (
                        <div className="w-full h-full bg-primary flex items-center justify-center text-white text-3xl font-black">
                          f
                        </div>
                      )}
                    </div>
                    {/* Verification Badge: Symmetrical Offset */}
                    <div className="absolute bottom-1 right-1 w-7 h-7 bg-primary rounded-full border-[3px] border-surface flex items-center justify-center text-white shadow-md">
                      <Icon icon="ph:check-bold" className="text-[10px]" />
                    </div>
                  </div>

                  {/* Text Hierarchy */}
                  <div className="text-center space-y-2 mb-8">
                    <h2 className="font-bold text-xl text-text leading-tight px-2">
                      {title || "Facebook Page"}
                    </h2>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {description ||
                        "Connect with us on Facebook for updates."}
                    </p>
                  </div>

                  {/* Primary Action: Standard Button Height (h-12) */}
                  <a
                    href={fbUrl || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full h-12 items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold shadow-md transition-all active:scale-[0.98]"
                  >
                    <Icon icon="ph:facebook-logo-bold" className="text-xl" />
                    Visit Facebook Page
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* 3. QR Code Tab: Component Geometry */
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            {qrValue ? (
              <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-primary/10 mb-6">
                  <Icon
                    icon="ph:facebook-logo-bold"
                    className="text-3xl text-primary"
                  />
                </div>

                <h3 className="text-xl font-bold text-text mb-2">Follow Us</h3>
                <p className="text-sm text-text-muted mb-8 px-4">
                  Scan to instantly visit our Facebook profile
                </p>

                <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner">
                  <QRCode value={qrValue} size={200} />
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
