"use client";

import React, { useState } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import QrDesignCTA from "./QrDesignCTA";
import { buildPalette } from "./previewTheme";

export default function LocationPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const [mapView, setMapView] = useState("roadmap");
  const { design, content } = data || {};
  const { primaryColor, secondaryColor } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });

  // 1. Global Symmetry Fallbacks (Delhi Default)
  const DELHI_DEFAULTS = {
    address: "Connaught Place, New Delhi, Delhi 110001, India",
    lat: "28.6139",
    lng: "77.2090",
    name: "New Delhi",
  };

  const address = content?.address || DELHI_DEFAULTS.address;
  const rawLat = content?.latitude;
  const rawLng = content?.longitude;
  const hasCoords =
    rawLat !== undefined &&
    rawLng !== undefined &&
    String(rawLat).trim() !== "" &&
    String(rawLng).trim() !== "";
  const latitude = hasCoords ? rawLat : DELHI_DEFAULTS.lat;
  const longitude = hasCoords ? rawLng : DELHI_DEFAULTS.lng;
  const locationName =
    content?.locationName?.trim() || content?.address || DELHI_DEFAULTS.name;
  const { phone, email } = content || {};

  // URL Generation System — prefer coordinates when provided, otherwise fall back to using the address
  const mapUrl = hasCoords
    ? `http://maps.google.com/?q=${latitude},${longitude}`
    : `http://maps.google.com/?q=${encodeURIComponent(address)}`;
  const directionsUrl = hasCoords
    ? `http://maps.google.com/maps?daddr=${latitude},${longitude}`
    : `http://maps.google.com/maps?daddr=${encodeURIComponent(address)}`;
  const embedSrc = `http://maps.google.com/maps?q=${encodeURIComponent(address)}&hl=en;z=14&output=embed&maptype=${mapView}`;

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      {/* Tab Navigation System */}
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="flex flex-col h-full bg-page">
            {/* 2. Map Viewport: Symmetrical Geometry */}
            <div className="relative h-80 w-full shrink-0 overflow-hidden border-b border-border-line bg-muted">
              <iframe
                className="w-full h-full border-0"
                src={embedSrc}
                allowFullScreen
                loading="lazy"
                title="Location Map"
              />

              {/* Map Type Toggle: Elevated Surface */}
              <div className="absolute top-4 right-4 flex bg-surface/90 backdrop-blur-md rounded-lg shadow-xl p-1 border border-border-line">
                <button
                  onClick={() => setMapView("roadmap")}
                  className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-md transition-all ${
                    mapView === "roadmap"
                      ? "bg-primary text-white"
                      : "text-text-muted hover:bg-muted"
                  }`}
                  style={
                    mapView === "roadmap"
                      ? { backgroundColor: palette.primary }
                      : {}
                  }
                >
                  Map
                </button>
                <button
                  onClick={() => setMapView("satellite")}
                  className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-md transition-all ${
                    mapView === "satellite"
                      ? "bg-primary text-white"
                      : "text-text-muted hover:bg-muted"
                  }`}
                  style={
                    mapView === "satellite"
                      ? { backgroundColor: palette.primary }
                      : {}
                  }
                >
                  Satellite
                </button>
              </div>

              {/* Identity Badge: Symmetrical Center-Offset */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 bg-surface/95 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-border-line">
                <div className="w-10 h-10 rounded-xl bg-danger flex items-center justify-center shrink-0">
                  <Icon icon="ph:map-pin-fill" className="text-white text-xl" />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] font-black uppercase tracking-tighter text-text-subtle">
                    Active Location
                  </span>
                  <p className="text-sm font-bold text-text truncate">
                    {locationName}
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Detail Stack: Vertical Rhythm Discipline */}
            <div className="flex-1 p-6 flex flex-col gap-8">
              <div className="space-y-3">
                <h2 className="text-2xl font-black text-text leading-tight">
                  {locationName}
                </h2>
                <div className="flex items-start gap-3">
                  <Icon
                    icon="ph:map-pin-bold"
                    className="text-xl mt-0.5"
                    style={{ color: palette.primary }}
                  />
                  <p className="text-sm text-text-muted leading-relaxed">
                    {address}
                  </p>
                </div>
              </div>

              {/* Contact Hub: Normalized Rows */}
              {(phone || email) && (
                <div className="grid gap-3">
                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="flex items-center gap-4 p-3 bg-surface border border-border-line rounded-xl hover:bg-muted transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-page flex items-center justify-center shrink-0">
                        <Icon
                          icon="ph:phone-bold"
                          className="text-xl"
                          style={{ color: palette.primary }}
                        />
                      </div>
                      <span className="text-sm font-bold text-text truncate">
                        {phone}
                      </span>
                    </a>
                  )}
                  {email && (
                    <a
                      href={`mailto:${email}`}
                      className="flex items-center gap-4 p-3 bg-surface border border-border-line rounded-xl hover:bg-muted transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-page flex items-center justify-center shrink-0">
                        <Icon
                          icon="ph:envelope-bold"
                          className="text-xl"
                          style={{ color: palette.primary }}
                        />
                      </div>
                      <span className="text-sm font-bold text-text truncate">
                        {email}
                      </span>
                    </a>
                  )}
                </div>
              )}

              {/* Action Anchors: Symmetrical Grid Dock */}
              <div className="mt-auto flex flex-col gap-4">
                <a
                  href={directionsUrl}
                  target="_blank"
                  className="flex w-full h-14 items-center justify-center gap-2 rounded-2xl font-bold text-white shadow-lg active:scale-[0.98] transition-all"
                  style={{ backgroundColor: palette.primary }}
                >
                  <Icon icon="ph:navigation-arrow-bold" className="text-xl" />
                  Get Directions
                </a>

                <div className="grid grid-cols-2 gap-4">
                  <a
                    href={mapUrl}
                    target="_blank"
                    className="flex h-12 items-center justify-center gap-2 rounded-xl font-bold text-text border border-border-strong bg-surface hover:bg-muted transition-colors"
                  >
                    <Icon icon="ph:map-trifold-bold" />
                    View Map
                  </a>
                  <button
                    onClick={() =>
                      navigator.share?.({
                        title: locationName,
                        text: address,
                        url: mapUrl,
                      })
                    }
                    className="flex h-12 items-center justify-center gap-2 rounded-xl font-bold text-text border border-border-strong bg-surface hover:bg-muted transition-colors"
                  >
                    <Icon icon="ph:share-bold" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* 4. QR Code Tab: Symmetry Guardrail Applied */
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
              {/* Header Anchor */}
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-page border border-border-line"
                style={{ color: palette.primary }}
              >
                <Icon icon="ph:map-pin-bold" className="text-3xl" />
              </div>

              {/* Identity Stack: Constrained Text for Parent Alignment */}
              <div className="space-y-2 mb-8 flex flex-col items-center">
                <h3 className="text-xl font-black text-text leading-tight">
                  GPS Verification
                </h3>
                <p className="text-sm text-text-muted leading-relaxed max-w-[220px] mx-auto">
                  Scan to sync this location directly to your device
                </p>
              </div>

              {/* QR Matrix Area */}
                <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner mb-8">
                <QRCode value={qrValue || directionsUrl} size={180} level="H" />
              </div>

              <QrDesignCTA primaryColor={palette.primary} />

              {/* Meta Brand Anchor */}
              <div className="flex flex-col items-center gap-1">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle">
                  Precision Verified • 2026
                </p>
                <div className="h-1 w-8 bg-border-line rounded-full" />
              </div>
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}
