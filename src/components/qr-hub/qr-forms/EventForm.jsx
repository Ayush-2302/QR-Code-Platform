"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";
import Alert from "../../ui/Alert";

const EventForm = ({
  formik,
  bgColor,
  setBgColor,
  coverImage,
  handleImageUpload,
  removeCover,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
  formError,
  setFormError,
}) => {
  const [showColorPicker, setShowColorPicker] = useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      {formError && (
        <Alert
          type="error"
          message={formError}
          onClose={() => setFormError(null)}
          className="mb-4"
        />
      )}

      {/* SECTION 1: IDENTITY */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:ticket-bold" className="text-primary" />
          Event Identity
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Event Title *
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="e.g. Summer Music Festival"
              {...formik.getFieldProps("eventTitle")}
            />
            {formik.touched.eventTitle && formik.errors.eventTitle && (
              <p className="text-danger text-[10px] mt-1 font-medium">
                {formik.errors.eventTitle}
              </p>
            )}
          </div>

          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Organizer
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
              placeholder="Host Name"
              {...formik.getFieldProps("organizer")}
            />
          </div>
        </div>
      </div>

      {/* SECTION 2: SCHEDULE */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:clock-bold" className="text-primary" />
          Date & Time
        </h3>

        <div className="backdrop-blur-xl p-4 rounded-2xl border border-muted shadow-inner space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-text-muted uppercase mb-1.5 block">
                Start Date *
              </label>
              <input
                type="date"
                className="w-full bg-muted/50 p-2.5 rounded-lg border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-sm"
                {...formik.getFieldProps("startDate")}
              />
              {formik.touched.startDate && formik.errors.startDate && (
                <p className="text-danger text-[10px] mt-1 font-medium">
                  {formik.errors.startDate}
                </p>
              )}
            </div>
            <div>
              <label className="text-[10px] font-bold text-text-muted uppercase mb-1.5 block">
                Start Time
              </label>
              <input
                type="time"
                className="w-full bg-muted/50 p-2.5 rounded-lg border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-sm"
                {...formik.getFieldProps("startTime")}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-text-muted uppercase mb-1.5 block">
                End Date
              </label>
              <input
                type="date"
                className="w-full bg-muted/50 p-2.5 rounded-lg border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-sm"
                {...formik.getFieldProps("endDate")}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-text-muted uppercase mb-1.5 block">
                End Time
              </label>
              <input
                type="time"
                className="w-full bg-muted/50 p-2.5 rounded-lg border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-sm"
                {...formik.getFieldProps("endTime")}
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: LOCATION & ABOUT */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:map-pin-line-bold" className="text-primary" />
          Location & About
        </h3>
        <div className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Location
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
              placeholder="123 Main St, City"
              {...formik.getFieldProps("location")}
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Description
            </label>
            <textarea
              rows="3"
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
              placeholder="Tell us more about the event..."
              {...formik.getFieldProps("description")}
            />
          </div>
        </div>
      </div>

      {/* SECTION 4: DESIGN & ASSETS */}
      <div className="space-y-4 pt-4 border-t border-border-strong/50">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:palette-bold" className="text-primary" />
          Branding & Actions
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-muted/10 p-4 rounded-2xl border border-muted">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Cover Image
            </label>
            <div className="relative group/cover">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="block w-full text-[10px] text-text-muted file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition cursor-pointer"
              />
              {coverImage && (
                <button
                  type="button"
                  onClick={removeCover}
                  className="mt-2 text-[10px] font-bold text-danger flex items-center gap-1 hover:underline"
                >
                  <Icon icon="ph:trash" /> Remove Cover
                </button>
              )}
            </div>
          </div>
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Theme Color
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ backgroundColor: bgColor }}
                onClick={() => setShowColorPicker(!showColorPicker)}
              />
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-text-muted">
                  {bgColor}
                </span>
                <button
                  type="button"
                  onClick={() => setShowColorPicker(!showColorPicker)}
                  className="text-[10px] font-bold text-primary hover:underline text-left"
                >
                  {showColorPicker ? "Done" : "Change"}
                </button>
              </div>
            </div>
            {showColorPicker && (
              <div className="absolute z-60 mt-3">
                <div
                  className="fixed inset-0"
                  onClick={() => setShowColorPicker(false)}
                />
                <div className="relative">
                  <SketchPicker
                    color={bgColor}
                    onChange={(c) => setBgColor(c.hex)}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
                Ticket / Info Link
              </label>
              <input
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-mono text-xs"
                placeholder="https://..."
                {...formik.getFieldProps("ticketUrl")}
              />
              {formik.touched.ticketUrl && formik.errors.ticketUrl && (
                <p className="text-danger text-[10px] mt-1 font-medium">
                  {formik.errors.ticketUrl}
                </p>
              )}
            </div>
            <div>
              <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
                Button Text
              </label>
              <input
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-bold"
                placeholder="Get Tickets"
                {...formik.getFieldProps("buttonText")}
              />
            </div>
          </div>
        </div>
      </div>

      {/* SAVE BUTTON */}
      <div className="pt-4">
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleSaveAndGenerate}
          disabled={isSaving}
          loading={isSaving}
          className="py-4 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Icon
            icon={generatedLink ? "ph:check-circle-bold" : "ph:qr-code-bold"}
            className="mr-2 text-xl"
          />
          {isSaving
            ? "Saving Event..."
            : generatedLink
              ? "Changes Saved!"
              : "Generate Event QR"}
        </Button>
      </div>

      {generatedLink && (
        <div className="p-4 rounded-2xl bg-secondary/10 border border-secondary/20 animate-in zoom-in-95 duration-300">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
              <Icon icon="ph:link-bold" />
            </div>
            <div>
              <p className="text-xs font-bold text-text-muted uppercase">
                Shareable Link
              </p>
              <a
                href={generatedLink}
                target="_blank"
                className="text-sm font-bold text-primary hover:underline break-all"
              >
                {generatedLink}
              </a>
            </div>
          </div>
          <p className="text-[10px] text-text-muted italic">
            Scan the QR code in the preview to test your landing page.
          </p>
        </div>
      )}
    </div>
  );
};

export default EventForm;
