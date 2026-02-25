"use client";

import React, { useState } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";

export default function EventPreview({ data, qrValue }) {
  const [activeTab, setActiveTab] = useState("preview");
  const { design, content } = data || {};
  const { primaryColor, secondaryColor, coverImage } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });

  const {
    eventTitle,
    organizer,
    description,
    location,
    startDate,
    endDate,
    startTime,
    endTime,
    ticketUrl,
    buttonText,
  } = content || {};

  const formatDate = (d) => {
    if (!d) return "";
    return new Date(d).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const startDisplay = `${formatDate(startDate)} ${startTime ? `• ${startTime}` : ""}`;
  const endDisplay = endDate
    ? `${formatDate(endDate)} ${endTime ? `• ${endTime}` : ""}`
    : "";

  const generateGoogleCalendarLink = () => {
    if (!eventTitle || !startDate) return "#";
    const s = new Date(`${startDate}T${startTime || "00:00"}`)
      .toISOString()
      .replace(/-|:|\.\d\d\d/g, "");
    const e = endDate
      ? new Date(`${endDate}T${endTime || "00:00"}`)
          .toISOString()
          .replace(/-|:|\.\d\d\d/g, "")
      : new Date(
          new Date(`${startDate}T${startTime || "00:00"}`).getTime() + 3600000,
        )
          .toISOString()
          .replace(/-|:|\.\d\d\d/g, "");

    return `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${s}/${e}&details=${encodeURIComponent(description || "")}&location=${encodeURIComponent(location || "")}&sf=true&output=xml`;
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="flex flex-col h-full bg-page">
            {/* 1. Hero Section */}
            <div className="relative h-56 w-full shrink-0">
              {coverImage ? (
                <img
                  src={coverImage}
                  className="w-full h-full object-cover"
                  alt="Cover"
                />
              ) : (
                <div className="w-full h-full bg-surface flex items-center justify-center text-text-subtle">
                  <Icon
                    icon="ph:calendar-blank-bold"
                    className="text-5xl opacity-20"
                  />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Symmetrical Date Badge */}
              <div className="absolute -bottom-6 left-6 w-16 h-18 bg-surface border border-border-strong rounded-2xl shadow-xl flex flex-col items-center justify-center overflow-hidden">
                <div className="bg-danger w-full py-1 text-center">
                  <span className="text-[10px] font-black text-white uppercase tracking-widest">
                    {startDate
                      ? new Date(startDate).toLocaleString("default", {
                          month: "short",
                        })
                      : "MON"}
                  </span>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <span className="text-2xl font-black text-text leading-none">
                    {startDate ? new Date(startDate).getDate() : "01"}
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Content Body */}
            <div className="flex flex-col p-6 pt-10">
              <h1 className="text-2xl font-black text-text mb-2 leading-tight">
                {eventTitle || "Untitled Event"}
              </h1>
              <p className="text-sm font-semibold mb-8">
                <span className="text-text-muted">Hosted by </span>
                <span style={{ color: palette.primary }}>
                  {organizer || "Independent Organizer"}
                </span>
              </p>

              {/* Info Blocks: Grid Symmetry */}
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl bg-surface border border-border-line flex items-center justify-center shrink-0"
                    style={{ color: palette.primary }}
                  >
                    <Icon icon="ph:clock-bold" className="text-xl" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-text-subtle uppercase tracking-widest mb-1">
                      Date & Time
                    </span>
                    <span className="text-sm text-text font-medium">
                      {startDisplay}
                    </span>
                    {endDisplay && (
                      <span className="text-sm text-text-muted">
                        {endDisplay}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl bg-surface border border-border-line flex items-center justify-center shrink-0"
                    style={{ color: palette.primary }}
                  >
                    <Icon icon="ph:map-pin-bold" className="text-xl" />
                  </div>
                  <div className="flex flex-col w-full">
                    <span className="text-xs font-bold text-text-subtle uppercase tracking-widest mb-1">
                      Location
                    </span>
                    <div className="p-3 bg-surface border border-border-line rounded-xl text-sm text-text font-medium">
                      {location || "Venue details coming soon"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Description Body */}
              <div className="mb-10">
                <h4 className="text-xs font-black text-text-subtle uppercase tracking-[0.2em] mb-4">
                  About this event
                </h4>
                <p className="text-sm text-text-muted whitespace-pre-wrap leading-relaxed">
                  {description ||
                    "Join us for this upcoming event. Full details will be shared by the organizer shortly."}
                </p>
              </div>

              {/* Action Group */}
              <div className="mt-auto space-y-3">
                {ticketUrl && (
                  <a
                    href={ticketUrl}
                    target="_blank"
                    className="flex w-full h-14 items-center justify-center rounded-2xl font-bold text-white shadow-lg active:scale-[0.98] transition-all"
                    style={{ backgroundColor: palette.primary }}
                  >
                    {buttonText || "Reserve Your Spot"}
                  </a>
                )}
                <a
                  href={generateGoogleCalendarLink()}
                  target="_blank"
                  className="flex w-full h-12 items-center justify-center rounded-2xl font-bold text-text border border-border-strong hover:bg-surface transition-colors"
                >
                  <Icon icon="ph:calendar-plus-bold" className="mr-2 text-lg" />
                  Add to Calendar
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* QR Code Tab: Symmetrical Alignment */
          <div className="flex flex-col items-center justify-center h-full p-8">
            <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center text-center">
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
              <h3 className="text-xl font-bold text-text mb-2">Event Ticket</h3>
              <p className="text-sm text-text-muted mb-8">
                Scan to view event details and register
              </p>

              <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner">
                {qrValue ? (
                  <QRCode value={qrValue} size={200} />
                ) : (
                  <div className="w-[200px] h-[200px] bg-muted/20 flex items-center justify-center italic text-xs text-text-subtle">
                    Generating event QR...
                  </div>
                )}
              </div>

              <p className="mt-8 text-[10px] font-black text-text-subtle uppercase tracking-[0.2em]">
                Ticketing System ID: EV-2026
              </p>
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}
