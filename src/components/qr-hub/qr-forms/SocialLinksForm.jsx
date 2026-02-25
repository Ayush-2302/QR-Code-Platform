"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";

const SOCIAL_OPTIONS = [
  "Web",
  "Dribbble",
  "Facebook",
  "Flickr",
  "GitHub",
  "GitLab",
  "Google Review",
  "Line",
  "LinkedIn",
  "Pinterest",
  "Reddit",
  "Skype",
  "Snapchat",
  "TripAdvisor",
  "Tumblr",
  "Vimeo",
  "Vkontakte",
  "Xing",
  "YouTube",
  "Instagram",
  "TikTok",
  "WhatsApp",
  "Telegram",
  "Facebook Messenger",
  "Yelp",
  "Uber Eats",
  "Postmates",
  "OpenTable",
  "Spotify",
  "SoundCloud",
  "Apple Music",
  "OnlyFans",
  "DoorDash",
  "Trustpilot",
  "Signal",
  "WeChat",
];

const SocialLinksForm = ({
  formik,
  primaryColor,
  setPrimaryColor,
  images,
  handleImageUpload,
  removeImage,
  addLink,
  removeLink,
  updateLink,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
}) => {
  const [showPrimaryPicker, setShowPrimaryPicker] = useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      {/* SECTION 1: PAGE DETAILS */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:identification-card-bold" className="text-primary" />
          Page Details
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Page Title *
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="e.g. My Portfolio / Social Hub"
              {...formik.getFieldProps("title")}
            />
            {formik.touched.title && formik.errors.title && (
              <p className="text-danger text-[10px] mt-1 font-medium">
                {formik.errors.title}
              </p>
            )}
          </div>

          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Description
            </label>
            <textarea
              rows="2"
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-medium"
              placeholder="Welcome to my link hub! Find me everywhere..."
              {...formik.getFieldProps("description")}
            />
          </div>
        </div>
      </div>

      {/* SECTION 2: IMAGES */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:image-bold" className="text-primary" />
          Images & Gallery
        </h3>
        <div className="backdrop-blur-xl p-4 rounded-2xl border border-muted shadow-inner bg-muted/10 space-y-4">
          <div className="relative">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="block w-full text-[10px] text-text-muted file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition cursor-pointer"
            />
          </div>

          {images.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-border-strong/30">
              {images.map((img, i) => (
                <div
                  key={i}
                  className="relative group/img animate-in zoom-in-50 duration-200"
                >
                  <img
                    src={img}
                    className="w-14 h-14 object-cover rounded-lg shadow-md border border-border-strong/50 group-hover/img:brightness-75 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-danger text-white rounded-full flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition shadow-lg scale-0 group-hover/img:scale-100 text-[10px]"
                  >
                    <Icon icon="ph:x-bold" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* SECTION 3: LINKS */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Icon icon="ph:link-bold" className="text-primary" />
            Social Links
          </span>
          <button
            type="button"
            onClick={addLink}
            className="text-[10px] bg-primary/10 text-primary px-3 py-1 rounded-full hover:bg-primary/20 transition font-bold"
          >
            + Add Link
          </button>
        </h3>

        <div className="space-y-4">
          {formik.values.links.map((link, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-muted/10 border border-muted shadow-sm space-y-3 relative group animate-in fade-in slide-in-from-right-2 duration-300"
            >
              <button
                type="button"
                onClick={() => removeLink(i)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-danger text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow-lg scale-0 group-hover:scale-100"
              >
                <Icon icon="ph:x-bold" className="text-xs" />
              </button>

              <div className="flex gap-3">
                <div className="relative w-[120px]">
                  <select
                    className="w-full bg-muted/50 p-2 rounded-lg border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-xs appearance-none cursor-pointer"
                    value={link.type}
                    onChange={(e) => updateLink(i, "type", e.target.value)}
                  >
                    {SOCIAL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <Icon
                    icon="ph:caret-down-bold"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none text-[10px]"
                  />
                </div>
                <input
                  className="flex-1 bg-muted/50 p-2 rounded-lg border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-xs font-bold"
                  placeholder="Label (e.g. Portfolio)"
                  value={link.label}
                  onChange={(e) => updateLink(i, "label", e.target.value)}
                />
              </div>
              <input
                className="w-full bg-muted/50 p-2 rounded-lg border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-xs font-mono"
                placeholder="URL (https://...)"
                value={link.url}
                onChange={(e) => updateLink(i, "url", e.target.value)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 4: THEME */}
      <div className="space-y-4 pt-4 border-t border-border-strong/50">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:palette-bold" className="text-primary" />
          Theme Colors
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-muted/20 p-4 rounded-2xl border border-muted">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Primary Color
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ backgroundColor: primaryColor }}
                onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
              />
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-text-muted">
                  {primaryColor}
                </span>
                <button
                  type="button"
                  onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
                  className="text-[10px] font-bold text-primary hover:underline text-left"
                >
                  {showPrimaryPicker ? "Done" : "Change"}
                </button>
              </div>
            </div>
            {showPrimaryPicker && (
              <div className="absolute z-10 mt-3">
                <div
                  className="fixed inset-0"
                  onClick={() => setShowPrimaryPicker(false)}
                />
                <div className="relative">
                  <SketchPicker
                    color={primaryColor}
                    onChange={(c) => setPrimaryColor(c.hex)}
                  />
                </div>
              </div>
            )}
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
            ? "Saving Social Links..."
            : generatedLink
              ? "Changes Saved!"
              : "Generate Social QR"}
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

export default SocialLinksForm;
