"use client";

import React, { useState } from "react";
import QRCode from "react-qr-code";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";
import QrDesignCTA from "./QrDesignCTA";

/**
 * QRPDFPreview: Symmetrical Document Sharing Component
 * Optimized for high-density mobile displays and rapid asset delivery.
 */
export default function QRPDFPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { content, design } = data || {};
  const { title, description, company, website, pdfBase64 } = content || {};
  const { primaryColor, secondaryColor, logo, font } = design || {};
  
  const palette = buildPalette({ primaryColor, secondaryColor });
  const fontFamily = font || "inherit";

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      {/* 1. Global Navigation Symmetry */}
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="relative flex flex-col h-full bg-page" style={{ fontFamily }}>
            
            {/* 2. Brand Header: Symmetrical Anchor Section */}
            <div 
              className="relative h-48 w-full shrink-0 flex flex-col items-center justify-center p-6 text-center overflow-hidden"
              style={{ backgroundColor: palette.primary }}
            >
              {/* Pattern Overlay for Visual Depth */}
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <Icon icon="ph:file-pdf-duotone" className="text-[12rem] absolute -right-10 -bottom-10 rotate-12" />
              </div>

              <div className="relative z-10 flex flex-col items-center gap-3">
                {logo ? (
                  <div className="w-20 h-20 rounded-2xl bg-surface p-1 shadow-2xl border-4 border-surface/30">
                    <img src={logo} className="w-full h-full rounded-xl object-contain" alt="Logo" />
                  </div>
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-surface/20 backdrop-blur-md flex items-center justify-center border-2 border-surface/30">
                    <Icon icon="ph:buildings-bold" className="text-4xl text-white" />
                  </div>
                )}
                <p className="text-xs font-black uppercase tracking-[0.2em] text-white/80">
                  {company || "Company Name"}
                </p>
              </div>
            </div>

            {/* 3. Content Body: Rigid Gutter System */}
            <div className="flex-1 flex flex-col p-6 -mt-8 relative z-20">
              <div className="bg-surface border border-border-strong rounded-4xl p-6 shadow-xl flex-1 flex flex-col">
                
                <div className="text-center mb-6">
                  <h1 className="text-xl font-black text-text leading-tight mb-2">
                    {title || "PDF Document"}
                  </h1>
                  {description && (
                    <p className="text-sm text-text-muted leading-relaxed line-clamp-2">
                      {description}
                    </p>
                  )}
                </div>

                {/* PDF Viewport: Standardized Frame Geometry */}
                <div className="flex-1 min-h-[280px] bg-muted rounded-2xl border border-border-line overflow-hidden relative mb-6">
                  {pdfBase64 ? (
                    <iframe
                      src={pdfBase64}
                      className="w-full h-full border-0 pointer-events-none"
                      title="PDF Preview"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-30">
                      <Icon icon="ph:file-pdf-light" className="text-6xl" />
                      <span className="text-xs font-bold uppercase tracking-widest">Awaiting File</span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-[10px] font-black text-white px-3 py-1 rounded-full uppercase tracking-widest border border-white/10">
                    Preview Mode
                  </div>
                </div>

                {/* Action Dock: Symmetrical UI Controls */}
                <div className="space-y-4">
                  {pdfBase64 && (
                    <a
                      href={pdfBase64}
                      download={title ? `${title}.pdf` : "document.pdf"}
                      className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl font-bold text-white shadow-lg active:scale-[0.98] transition-all"
                      style={{ backgroundColor: palette.primary }}
                    >
                      <Icon icon="ph:download-simple-bold" className="text-xl" />
                      Download PDF
                    </a>
                  )}
                  
                  {website && (
                    <a
                      href={website}
                      target="_blank"
                      className="flex items-center justify-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest py-2"
                      style={{ color: palette.primary }}
                    >
                      <Icon icon="ph:globe-bold" className="text-base" />
                      Official Website
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* 4. QR Tab: Perfect Vertical Centering */
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-page border border-border-line"
                style={{ color: palette.primary }}
              >
                <Icon icon="ph:file-pdf-bold" className="text-3xl" />
              </div>
              
              <h3 className="text-xl font-black text-text mb-2">Instant Access</h3>
              <p className="text-sm text-text-muted mb-8 max-w-[210px] mx-auto leading-relaxed">
                Scan to securely download the digital PDF directly to your device.
              </p>
              
              <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner mb-8">
                <QRCode value={qrValue || "https://pdf.connect"} size={180} level="H" />
              </div>

              <QrDesignCTA primaryColor={palette.primary} />
              
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle">
                Secure Doc-Transfer 2026
              </p>
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}