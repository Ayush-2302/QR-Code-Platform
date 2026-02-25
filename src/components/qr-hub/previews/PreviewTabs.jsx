"use client";

import React from "react";
import { Icon } from "@iconify/react";
import { basePalette } from "./previewTheme";

export default function PreviewTabs({
  activeTab,
  onChange,
  palette = basePalette,
}) {
  const tabs = [
    { id: "preview", label: "Preview", icon: "ph:eye-bold" },
    { id: "qr", label: "QR Code", icon: "ph:qr-code-bold" },
  ];

  return (
    <div className="relative flex w-full max-w-[320px] bg-surface border border-border-line p-1 rounded-2xl shadow-sm overflow-hidden">
      {/* 1. Symmetrical Sliding Indicator */}
      <div
        className="absolute top-1 bottom-1 transition-all duration-300 ease-out rounded-xl shadow-md pointer-events-none"
        style={{
          width: "calc(50% - 4px)",
          left: activeTab === "preview" ? "4px" : "50%",
          backgroundColor: palette.primary || "#3b82f6",
        }}
      />

      {/* 2. Symmetrical Button Grid */}
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange?.(tab.id)}
            className={`
              relative z-10 flex-1 flex items-center justify-center gap-2 h-10
              text-[10px] font-black uppercase tracking-[0.15em] transition-colors duration-300
              ${isActive ? "text-white" : "text-text-muted hover:text-text"}
            `}
          >
            <Icon 
              icon={tab.icon} 
              className={`text-lg transition-transform duration-300 ${isActive ? 'scale-110' : 'scale-100'}`} 
            />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}