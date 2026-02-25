"use client";
import React, { useState } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";
import QrDesignCTA from "./QrDesignCTA";

export default function AppPreview({
  logo,
  appName,
  developer,
  description,
  storeLinks,
  primaryColor,
  secondaryColor,
  qrValue,
  isReady,
  qrName,
  selectedFont = "GT Walsheim Pro",
}) {
  const [activeTab, setActiveTab] = useState("preview");
  const palette = buildPalette({ primaryColor, secondaryColor });
  const resolvedQrValue = qrValue || storeLinks?.[0]?.url || "";

  const getStoreDetails = (type) => {
    const stores = {
      Google: {
        icon: "logos:google-play-icon",
        subtitle: "Get it on",
        title: "Google Play",
      },
      Apple: {
        icon: "logos:apple",
        subtitle: "Download on the",
        title: "App Store",
      },
      Amazon: {
        icon: "ri:amazon-fill",
        subtitle: "Available at",
        title: "Amazon Appstore",
      },
      default: {
        icon: "ph:download-bold",
        subtitle: "Download from",
        title: "App Store",
      },
    };
    return stores[type] || stores.default;
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      {/* 1. Global Symmetry: Header Navigation */}
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        <div className="flex flex-col h-full bg-page">
          {activeTab === "preview" ? (
            <div className="flex flex-col h-full relative">
              {/* Refined Background System */}
              <div className="absolute inset-0 bg-surface opacity-40 z-0" />

              <div className="relative z-10 flex flex-col h-full p-6 pt-12">
                {/* Header Section */}
                <h1
                  className="text-2xl font-bold text-center text-text mb-8"
                  style={{ fontFamily: selectedFont }}
                >
                  {qrName || "App Download"}
                </h1>

                {/* Main Component Card */}
                <div className="flex-1 flex flex-col items-center bg-surface border border-border-strong rounded-2xl p-6 shadow-sm">
                  {/* App Identity: Symmetrical Logo Placement */}
                  <div className="relative -mt-16 mb-4">
                    {logo ? (
                      <img
                        src={logo}
                        className="w-24 h-24 rounded-2xl shadow-md object-cover border-4 border-surface"
                        alt="App Logo"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-2xl bg-muted flex items-center justify-center border-4 border-surface">
                        <Icon
                          icon="ph:app-store-logo-bold"
                          className="text-4xl text-text-subtle"
                        />
                      </div>
                    )}
                  </div>

                  <h2
                    className="text-2xl font-bold text-center text-text mb-1"
                    style={{ fontFamily: selectedFont }}
                  >
                    {appName || "Your App Name"}
                  </h2>

                  {developer && (
                    <p
                      className="text-sm font-semibold text-center mb-4"
                      style={{ color: palette.primary }}
                    >
                      {developer}
                    </p>
                  )}

                  {description && (
                    <p className="text-sm text-text-muted text-center mb-6 leading-relaxed max-w-[280px]">
                      {description}
                    </p>
                  )}

                  {/* Horizontal Rhythm: Ratings & Stats */}
                  <div className="flex items-center justify-center gap-6 w-full mb-8 py-4 border-y border-border-line">
                    <div className="text-center">
                      <div className="flex items-center justify-center text-accent text-xs gap-0.5">
                        {[...Array(4)].map((_, i) => (
                          <Icon key={i} icon="ph:star-fill" />
                        ))}
                        <Icon icon="ph:star-half-fill" />
                      </div>
                      <p className="text-[10px] uppercase tracking-wider text-text-subtle mt-1">
                        4.5 Ratings
                      </p>
                    </div>
                    <div className="h-8 w-px bg-border-line" />
                    <div className="text-center">
                      <p className="text-sm font-bold text-text">10K+</p>
                      <p className="text-[10px] uppercase tracking-wider text-text-subtle mt-1">
                        Downloads
                      </p>
                    </div>
                  </div>

                  {/* Store Actions: Flex Discipline */}
                  <div className="w-full space-y-4 mb-6">
                    {storeLinks?.length > 0 ? (
                      storeLinks.map((store, index) => {
                        const details = getStoreDetails(store.type);
                        return (
                          <a
                            key={index}
                            href={store.url || "#"}
                            className="flex items-center gap-4 p-3 rounded-xl shadow-sm transition-all hover:brightness-110 active:scale-[0.98]"
                            style={{ backgroundColor: palette.primary }}
                          >
                            <div className="text-3xl text-white ml-2">
                              <Icon icon={details.icon} />
                            </div>
                            <div className="flex flex-col text-white">
                              <span className="text-[10px] opacity-80 uppercase font-bold tracking-tight">
                                {details.subtitle}
                              </span>
                              <span className="text-lg font-bold leading-none">
                                {details.title}
                              </span>
                            </div>
                          </a>
                        );
                      })
                    ) : (
                      <div className="flex flex-col items-center justify-center py-6 border-2 border-dashed border-border rounded-xl">
                        <p className="text-xs text-text-subtle italic">
                          No store links configured
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Secondary Alignment: Website CTA */}
                  {storeLinks?.[0]?.url && (
                    <a
                      href={storeLinks[0].url}
                      className="w-full mt-auto p-4 rounded-xl border border-border flex items-center justify-between hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-page flex items-center justify-center">
                          <Icon
                            icon="ph:globe-bold"
                            className="text-xl"
                            style={{ color: palette.primary }}
                          />
                        </div>
                        <div className="text-left">
                          <p className="text-[10px] text-text-subtle uppercase font-bold">
                            Official Site
                          </p>
                          <p className="text-sm font-bold text-text truncate max-w-[140px]">
                            {new URL(storeLinks[0]?.url).hostname}
                          </p>
                        </div>
                      </div>
                      <Icon
                        icon="ph:arrow-right-bold"
                        className="text-text-subtle"
                      />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* QR Code Doctrine: Perfect Center Alignment */
            <div className="flex flex-col items-center justify-center h-full p-8 text-center">
              {isReady || resolvedQrValue ? (
                <div className="w-full bg-surface border border-border-strong p-8 rounded-3xl shadow-xl flex flex-col items-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${palette.primary}15` }}
                  >
                    <Icon
                      icon="ph:device-mobile-camera-bold"
                      className="text-3xl"
                      style={{ color: palette.primary }}
                    />
                  </div>
                  <h3 className="text-xl font-bold text-text mb-2">
                    Scan to Download
                  </h3>
                  <p className="text-sm text-text-muted mb-8">
                    Instant access on your device
                  </p>

                  <div className="p-4 bg-white rounded-2xl border border-border shadow-inner mb-8">
                    <QRCode value={resolvedQrValue} size={200} />
                  </div>

                  <QrDesignCTA primaryColor={palette.primary} />
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4 opacity-50">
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
        </div>
      </MobileLayout>
    </div>
  );
}
