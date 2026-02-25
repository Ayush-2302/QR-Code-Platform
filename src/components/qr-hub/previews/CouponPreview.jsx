"use client";

import React, { useState } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";

export default function CouponPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { design, content } = data || {};
  const { primaryColor, secondaryColor } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });
  const {
    title = "Coupon Title",
    description = "Coupon Description",
    discount = "10%",
    code = "COUPON10",
    expiry = "2026-12-31",
    logo,
    backgroundImage,
    buttonText = "Claim Coupon",
    website = "",
  } = content || {};

  const calculateDaysUntilExpiry = () => {
    const today = new Date();
    const expiryDate = new Date(expiry);
    const diffTime = expiryDate - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const daysUntilExpiry = calculateDaysUntilExpiry();
  const isExpiringSoon = daysUntilExpiry <= 7 && daysUntilExpiry > 0;

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="relative flex flex-col h-full bg-page">
            {/* Background Layering */}
            <div className="absolute inset-0 z-0">
              {backgroundImage ? (
                <div
                  className="w-full h-full opacity-10 bg-center bg-cover"
                  style={{ backgroundImage: `url(${backgroundImage})` }}
                />
              ) : (
                <div className="w-full h-full bg-surface opacity-40" />
              )}
            </div>

            <div className="relative z-10 p-6 flex flex-col h-full">
              {/* Main Voucher Card */}
              <div className="flex-1 flex flex-col bg-surface border border-border-strong rounded-3xl shadow-xl overflow-hidden">
                {/* 1. Header Section */}
                <div className="p-6 flex flex-col items-center text-center">
                  <div className="w-full flex justify-between items-start mb-6">
                    {logo ? (
                      <div className="w-14 h-14 rounded-xl bg-white p-1 border border-border-line shadow-sm overflow-hidden">
                        <img
                          src={logo}
                          className="w-full h-full object-contain"
                          alt="Logo"
                        />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center border border-border-line">
                        <Icon
                          icon="ph:storefront-bold"
                          className="text-2xl text-text-subtle"
                        />
                      </div>
                    )}
                    <div
                      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${isExpiringSoon ? "bg-danger/10 text-danger" : "bg-primary/10 text-primary"}`}
                      style={
                        !isExpiringSoon
                          ? {
                              color: palette.primary,
                              backgroundColor: `${palette.primary}15`,
                            }
                          : {}
                      }
                    >
                      {isExpiringSoon
                        ? `Expiring: ${daysUntilExpiry}d`
                        : "Exclusive"}
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-text mb-2 leading-tight">
                    {title}
                  </h2>
                  <p className="text-sm text-text-muted leading-relaxed px-4">
                    {description}
                  </p>
                </div>

                {/* 2. Hero Discount Section */}
                <div className="flex flex-col items-center py-4">
                  <div className="relative group">
                    <div
                      className="absolute inset-0 rounded-2xl rotate-3 scale-105 opacity-20 blur-sm"
                      style={{ backgroundColor: palette.primary }}
                    />
                    <div
                      className="relative px-8 py-4 rounded-2xl shadow-lg flex flex-col items-center"
                      style={{ backgroundColor: palette.primary }}
                    >
                      <span className="text-[10px] font-black text-white/80 uppercase tracking-[0.2em]">
                        Save
                      </span>
                      <span className="text-5xl font-black text-white tabular-nums">
                        {discount}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3. The Perforation (Symmetry Anchor) */}
                <div className="relative flex items-center py-6">
                  <div className="absolute left-[-12px] w-6 h-6 rounded-full bg-page border-r border-border-strong shadow-inner" />
                  <div className="flex-1 border-t-2 border-dashed border-border-line mx-4" />
                  <div className="absolute right-[-12px] w-6 h-6 rounded-full bg-page border-l border-border-strong shadow-inner" />
                </div>

                {/* 4. Claim Section */}
                <div className="p-6 pt-0 mt-auto flex flex-col gap-6">
                  <div className="flex flex-col items-center gap-3">
                    <span className="text-[10px] font-black text-text-subtle uppercase tracking-widest">
                      Coupon Code
                    </span>
                    <div className="w-full py-4 bg-muted/30 border-2 border-dashed border-border-strong rounded-xl relative group">
                      <p className="font-mono text-2xl font-black text-text text-center tracking-[0.25em] select-all">
                        {code}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-2 text-xs font-bold text-text-muted">
                      <Icon icon="ph:calendar-check-bold" className="text-lg" />
                      <span>Valid until {expiry}</span>
                    </div>

                    {website && (
                      <a
                        href={website}
                        target="_blank"
                        className="flex w-full items-center justify-center gap-2 h-14 rounded-2xl font-bold text-white shadow-lg transition-transform active:scale-[0.98]"
                        style={{ backgroundColor: palette.primary }}
                      >
                        <Icon
                          icon="ph:shopping-cart-bold"
                          className="text-xl"
                        />
                        {buttonText}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* QR Code Tab: Symmetrical Center-Focus */
          <div className="flex flex-col items-center justify-center h-full p-8">
            <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ backgroundColor: `${palette.primary}10` }}
              >
                <Icon
                  icon="ph:ticket-bold"
                  className="text-3xl"
                  style={{ color: palette.primary }}
                />
              </div>
              <h3 className="text-xl font-bold text-text mb-1">
                Scan to Claim
              </h3>
              <p className="text-sm text-text-muted text-center mb-8">
                Share this offer with friends
              </p>

              <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner">
                {qrValue ? (
                  <QRCode value={qrValue} size={200} />
                ) : (
                  <div className="w-[200px] h-[200px] flex items-center justify-center bg-muted/20 italic text-xs text-text-subtle">
                    Generating QR...
                  </div>
                )}
              </div>

              <p className="mt-8 text-[10px] font-black text-text-subtle uppercase tracking-[0.2em]">
                Voucher Verification System
              </p>
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}
