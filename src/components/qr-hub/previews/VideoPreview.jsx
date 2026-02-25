"use client";

import React, { useState } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";
import QrDesignCTA from "./QrDesignCTA";

export default function VideoPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { design, content } = data || {};
  const { primaryColor, secondaryColor } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });
  
  const {
    company,
    title,
    description,
    buttonText,
    videoUrl,
    uploadedVideos = [],
    showVideoDirectly,
  } = content || {};

  const videoSrc = uploadedVideos.length > 0 ? uploadedVideos[0] : videoUrl;

  const getEmbedUrl = (url) => {
    if (!url) return "";
    if (url.includes("youtube.com") || url.includes("youtu.be")) {
      const vId = url.split("v=")[1] || url.split("/").pop();
      return `https://www.youtube.com/embed/${vId}`;
    }
    return url.replace("watch?v=", "embed/");
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      {/* Systemic Tab Navigation */}
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="relative flex flex-col h-full bg-page p-6 overflow-y-auto scrollbar-hide">
            {/* 1. Identity Header: Symmetrical Anchor */}
            <div className="flex flex-col items-center text-center mb-8 pt-4">
              <div
                className="w-24 h-24 rounded-4xl flex items-center justify-center text-white shadow-2xl relative overflow-hidden mb-4"
                style={{
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                }}
              >
                <div className="absolute inset-0 bg-white/10 backdrop-blur-xl" />
                <Icon icon="ph:play-circle-bold" className="text-4xl relative z-10" />
              </div>
              <h2 className="text-2xl font-black text-text leading-tight">
                {company || "Media Channel"}
              </h2>
              <p className="text-sm font-bold uppercase tracking-widest mt-1" style={{ color: palette.primary }}>
                {title || "Now Playing"}
              </p>
            </div>

            {/* 2. Media Stats: Grid Symmetry Doctrine */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { label: "Views", value: "2.2k", icon: "ph:eye-bold" },
                { label: "Length", value: "HD", icon: "ph:clock-bold" },
                { label: "Format", value: "1080p", icon: "ph:monitor-bold" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-surface border border-border-line rounded-2xl p-3 flex flex-col items-center gap-1 shadow-sm"
                >
                  <Icon icon={stat.icon} className="text-lg" style={{ color: palette.primary }} />
                  <span className="text-base font-black text-text leading-none">{stat.value}</span>
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-text-subtle">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* 3. Video Player: Controlled Aspect Ratio */}
            {showVideoDirectly && (
              <div className="mb-8">
                <div className="relative aspect-video rounded-[24px] overflow-hidden bg-black shadow-2xl border border-border-strong group">
                  {uploadedVideos.length > 0 ? (
                    <video
                      controls
                      className="w-full h-full object-cover"
                      src={uploadedVideos[0]}
                    />
                  ) : videoUrl ? (
                    <iframe
                      src={getEmbedUrl(videoUrl)}
                      className="w-full h-full border-0"
                      title="Video Player"
                      allowFullScreen
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-muted/20 text-text-subtle gap-2">
                      <Icon icon="ph:video-camera-slash-bold" className="text-4xl opacity-20" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Awaiting Feed</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 4. Description Content */}
            {description && (
              <div className="mb-8 p-5 bg-surface border border-border-line rounded-[24px]">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle mb-3 flex items-center gap-2">
                  <Icon icon="ph:info-bold" className="text-base" style={{ color: palette.primary }} />
                  About This Video
                </h3>
                <p className="text-sm text-text-muted leading-relaxed whitespace-pre-wrap">
                  {description}
                </p>
              </div>
            )}

            {/* 5. CTA Anchor: Fixed Visual Weight */}
            <div className="mt-auto pb-8">
              <a
                href={videoUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl font-bold text-white shadow-lg active:scale-[0.98] transition-all"
                style={{ backgroundColor: palette.primary }}
              >
                <Icon icon="ph:play-bold" className="text-xl" />
                {buttonText || "Launch Stream"}
              </a>
            </div>
          </div>
        ) : (
          /* QR Code Tab: Symmetrical Alignment Fix */
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-page border border-border-line shadow-sm"
                style={{ color: palette.primary }}
              >
                <Icon icon="ph:play-circle-bold" className="text-3xl" />
              </div>
              
              <h3 className="text-xl font-black text-text mb-2">Scan to Watch</h3>
              <p className="text-sm text-text-muted mb-8 max-w-[210px] mx-auto leading-relaxed">
                Scan to instantly stream the video content directly to your mobile device
              </p>
              
              <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner mb-8">
                {qrValue ? (
                  <QRCode value={qrValue} size={180} level="H" />
                ) : (
                  <div className="w-[180px] h-[180px] flex items-center justify-center bg-muted/20 italic text-xs text-text-subtle">
                    Generating video QR...
                  </div>
                )}
              </div>
              
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle mb-6">
                Video-Link Verified 2026
              </p>

              <QrDesignCTA primaryColor={palette.primary} />
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}