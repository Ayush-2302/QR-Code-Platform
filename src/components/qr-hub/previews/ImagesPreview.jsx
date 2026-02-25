"use client";

import React, { useState } from "react";
import QRCode from "react-qr-code";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";
import QrDesignCTA from "./QrDesignCTA";

export default function ImagesPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { design, content } = data || {};
  const { primaryColor, secondaryColor } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });
  
  const {
    galleryTitle = "My Gallery",
    galleryDescription = "Description...",
    website = "",
    buttonText = "View Gallery",
    images = [],
  } = content || {};

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="relative flex flex-col h-full bg-page p-6">
            {/* Header: Symmetrical Alignment */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black text-text mb-2">
                {galleryTitle}
              </h2>
              <p className="text-sm text-text-muted leading-relaxed px-4">
                {galleryDescription}
              </p>
            </div>

            {/* Stats Component: Grid Discipline */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { label: "Images", value: images.length || 0, icon: "ph:images-bold" },
                { label: "Views", value: Math.max(images.length * 120, 240), icon: "ph:eye-bold" },
                { label: "Likes", value: Math.max(images.length * 12, 18), icon: "ph:heart-bold" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-surface border border-border-line rounded-2xl py-4 flex flex-col items-center shadow-sm"
                >
                  <Icon
                    icon={stat.icon}
                    className="text-lg mb-1"
                    style={{ color: palette.primary }}
                  />
                  <div className="text-lg font-black text-text leading-none">{stat.value}</div>
                  <div className="text-[10px] font-bold uppercase tracking-tighter text-text-subtle mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Gallery Engine */}
            <div className="flex-1 flex flex-col gap-4">
              {images.length > 0 ? (
                <>
                  {/* Main Viewport: Fixed Aspect Ratio */}
                  <div className="relative aspect-square rounded-[24px] overflow-hidden bg-surface border border-border-strong shadow-xl">
                    <img
                      src={images[selectedImageIndex]}
                      className="w-full h-full object-cover transition-opacity duration-300"
                      alt={`Gallery Item ${selectedImageIndex + 1}`}
                    />

                    {/* Meta Overlay */}
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full border border-white/20">
                      {selectedImageIndex + 1} / {images.length}
                    </div>

                    {/* Navigation: Symmetrical Controls */}
                    {images.length > 1 && (
                      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                        <button
                          className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg pointer-events-auto active:scale-90 transition-transform"
                          onClick={() => setSelectedImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                        >
                          <Icon icon="ph:caret-left-bold" className="text-black text-lg" />
                        </button>
                        <button
                          className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg pointer-events-auto active:scale-90 transition-transform"
                          onClick={() => setSelectedImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                        >
                          <Icon icon="ph:caret-right-bold" className="text-black text-lg" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Thumbnail Strip: Horizontal Rhythm */}
                  <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                    {images.map((src, idx) => (
                      <button
                        key={idx}
                        className={`shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                          selectedImageIndex === idx
                            ? "border-primary shadow-md scale-105"
                            : "border-transparent opacity-50 hover:opacity-100"
                        }`}
                        style={selectedImageIndex === idx ? { borderColor: palette.primary } : {}}
                        onClick={() => setSelectedImageIndex(idx)}
                      >
                        <img src={src} className="w-full h-full object-cover" alt="Thumbnail" />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center bg-surface rounded-3xl border-2 border-dashed border-border-line text-center p-8">
                  <Icon icon="ph:image-square-bold" className="text-5xl text-text-subtle mb-4 opacity-20" />
                  <p className="text-text-muted text-sm font-medium">No images to display</p>
                </div>
              )}
            </div>

            {/* Global CTA Anchor */}
            {website && (
              <a
                href={website}
                target="_blank"
                className="w-full h-14 mt-6 rounded-2xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                style={{ backgroundColor: palette.primary }}
              >
                <Icon icon="ph:arrow-square-out-bold" className="text-xl" />
                {buttonText}
              </a>
            )}
          </div>
        ) : (
          /* QR Code Tab: Symmetrical Alignment */
          <div className="flex flex-col items-center justify-center h-full p-8">
            <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ backgroundColor: `${palette.primary}10` }}
              >
                <Icon icon="ph:images-bold" className="text-3xl" style={{ color: palette.primary }} />
              </div>
              <h3 className="text-xl font-bold text-text mb-2">Digital Gallery</h3>
              <p className="text-sm text-text-muted mb-8">Scan to view the curated collection</p>
              
              <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner">
                {qrValue ? (
                  <QRCode value={qrValue} size={200} />
                ) : (
                  <div className="w-[200px] h-[200px] flex items-center justify-center bg-muted/20 italic text-xs text-text-subtle">
                    Generating gallery QR...
                  </div>
                )}
              </div>
              
              <QrDesignCTA primaryColor={palette.primary} />
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}