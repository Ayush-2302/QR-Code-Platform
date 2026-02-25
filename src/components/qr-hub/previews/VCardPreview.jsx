"use client";

import React, { useState } from "react";
import QRCode from "react-qr-code";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";
import QrDesignCTA from "./QrDesignCTA";

export default function VCardPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { design, content } = data || {};
  const { primaryColor, secondaryColor, profileImage } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });
  
  const {
    givenName,
    familyName,
    jobTitle,
    company,
    summary,
    contacts = [],
    addContactTop = true,
    vcardText,
  } = content || {};

  const fullName = `${givenName || ""} ${familyName || ""}`.trim() || "Contact Name";

  const downloadVcf = () => {
    if (!vcardText) return;
    const blob = new Blob([vcardText], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fullName.replace(/\s+/g, "_")}.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const AddContactButton = () => (
    <button
      onClick={downloadVcf}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl font-bold text-white shadow-lg active:scale-[0.98] transition-all"
      style={{ backgroundColor: palette.primary }}
    >
      <Icon icon="ph:user-plus-bold" className="text-xl" />
      <span>Add Contact</span>
    </button>
  );

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="relative flex flex-col h-full bg-page p-6 overflow-y-auto scrollbar-hide">
            {/* 1. Profile Hub: Symmetrical Identity Section */}
            <div className="flex flex-col items-center text-center mb-8 pt-4">
              <div className="relative mb-6">
                {profileImage ? (
                  <div className="relative">
                    <img
                      src={profileImage}
                      className="w-32 h-32 rounded-[40px] shadow-2xl object-cover border-[6px] border-surface"
                      alt="Profile"
                    />
                    <div 
                      className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg border-4 border-page"
                      style={{ backgroundColor: palette.primary }}
                    >
                      <Icon icon="ph:check-bold" className="text-xl" />
                    </div>
                  </div>
                ) : (
                  <div className="w-32 h-32 rounded-[40px] bg-surface flex items-center justify-center text-text-subtle shadow-xl border-[6px] border-surface">
                    <Icon icon="ph:user-bold" className="text-5xl" />
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <h2 className="text-2xl font-black text-text leading-tight">{fullName}</h2>
                <p className="text-sm font-bold uppercase tracking-widest" style={{ color: palette.primary }}>
                  {jobTitle || "Professional Title"}
                </p>
                <p className="text-xs text-text-muted font-medium">{company || "Organization"}</p>
              </div>

              {summary && (
                <div className="mt-6 p-4 bg-surface border border-border-line rounded-2xl italic text-sm text-text-muted leading-relaxed">
                  "{summary}"
                </div>
              )}
            </div>

            {/* 2. Action Anchors: Strategic Placement */}
            {addContactTop && (
              <div className="mb-8">
                <AddContactButton />
              </div>
            )}

            {/* 3. Contact Matrix: Rigid List Discipline */}
            <div className="space-y-3 mb-8">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle mb-4 px-1">Contact Details</h3>
              {contacts.length > 0 ? (
                contacts.map((c, i) => (
                  <div
                    key={i}
                    className="group flex h-16 w-full items-center justify-between px-4 bg-surface border border-border-line rounded-2xl shadow-sm transition-all hover:border-primary/30"
                  >
                    <div className="flex items-center gap-4 overflow-hidden">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${palette.primary}15` }}>
                        <Icon 
                          icon={c.type === "email" ? "ph:envelope-bold" : c.type === "phone" ? "ph:phone-bold" : "ph:link-bold"} 
                          className="text-xl" 
                          style={{ color: palette.primary }} 
                        />
                      </div>
                      <div className="flex flex-col overflow-hidden">
                        <span className="text-[10px] font-black uppercase tracking-widest text-text-subtle leading-none mb-1">
                          {c.label || c.type}
                        </span>
                        <span className="text-sm font-bold text-text truncate">{c.value}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border-2 border-dashed border-border-line py-8 flex flex-col items-center justify-center opacity-40">
                  <Icon icon="ph:address-book-tabs-bold" className="text-3xl mb-2" />
                  <p className="text-xs font-bold uppercase tracking-widest">Empty Contacts</p>
                </div>
              )}
            </div>

            {!addContactTop && (
              <div className="mb-8">
                <AddContactButton />
              </div>
            )}

            {/* 4. Footer Dock: Symmetrical Split Grid */}
            <div className="grid grid-cols-2 gap-3 pb-8">
              <div className="bg-muted/50 rounded-2xl p-4 border border-border-line">
                <span className="text-[10px] font-black uppercase tracking-widest text-text-subtle block mb-1">Company</span>
                <span className="text-xs font-bold text-text truncate block">{company || "—"}</span>
              </div>
              <div className="bg-muted/50 rounded-2xl p-4 border border-border-line">
                <span className="text-[10px] font-black uppercase tracking-widest text-text-subtle block mb-1">Role</span>
                <span className="text-xs font-bold text-text truncate block">{jobTitle || "—"}</span>
              </div>
            </div>
          </div>
        ) : (
          /* 5. QR Tab: Structural Symmetry Fix */
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-page border border-border-line shadow-sm"
                style={{ color: palette.primary }}
              >
                <Icon icon="ph:id-card-bold" className="text-3xl" />
              </div>
              
              <h3 className="text-xl font-black text-text mb-2">Save Contact</h3>
              <p className="text-sm text-text-muted mb-8 max-w-[210px] mx-auto leading-relaxed">
                Scan to instantly add this professional profile to your phone contacts
              </p>
              
              <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner mb-8">
                {qrValue ? (
                  <QRCode value={qrValue} size={180} level="H" />
                ) : (
                  <div className="w-[180px] h-[180px] bg-muted/20 flex items-center justify-center italic text-xs text-text-subtle">
                    Generating contact QR...
                  </div>
                )}
              </div>
              
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle mb-6">
                VCard Verified 2026
              </p>

              <QrDesignCTA primaryColor={palette.primary} />
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}