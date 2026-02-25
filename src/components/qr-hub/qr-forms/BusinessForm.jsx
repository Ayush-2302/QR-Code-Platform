"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";

const BUSINESS_LINK_TYPES = [
  "Phone",
  "WhatsApp",
  "Email",
  "Website",
  "Google Maps",
  "Google Review",
  "Instagram",
  "Facebook",
  "LinkedIn",
  "TikTok",
  "YouTube",
  "Twitter",
  "GitHub",
  "Pinterest",
  "Yelp",
  "Trustpilot",
  "OpenTable",
  "Uber Eats",
  "DoorDash",
  "Other",
];
const INDUSTRY_OPTIONS = [
  "Technology",
  "Retail",
  "Food & Beverage",
  "Health",
  "Finance",
  "Education",
  "Travel",
  "Entertainment",
  "Professional Services",
  "Other",
];

const BusinessForm = ({
  formik,
  primaryColor,
  setPrimaryColor,
  secondaryColor,
  setSecondaryColor,
  handleFileUpload,
  logo,
  setLogo,
  setLogoBase64,
  cover,
  setCover,
  setCoverBase64,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
  addLink,
  removeLink,
  updateLink,
}) => {
  const [showPrimaryPicker, setShowPrimaryPicker] = useState(false);
  const [showSecondaryPicker, setShowSecondaryPicker] = useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      {/* SECTION 1: BUSINESS PROFILE */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:briefcase-bold" className="text-primary" />
          Business Profile
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Business Name *
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="E.g. Apex Digital Solutions"
              {...formik.getFieldProps("businessName")}
            />
            {formik.touched.businessName && formik.errors.businessName && (
              <p className="text-danger text-[10px] mt-1 font-medium">
                {formik.errors.businessName}
              </p>
            )}
          </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
                Tagline
              </label>
              <input
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
                placeholder="Innovating the Future"
                {...formik.getFieldProps("tagline")}
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
                Industry
              </label>
                <select
                  className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text appearance-none cursor-pointer"
                  {...formik.getFieldProps("industry")}
                >
                  <option value="">Select industry</option>
                  {INDUSTRY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-muted/10 p-4 rounded-2xl border border-muted">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Logo
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e, setLogo, setLogoBase64)}
                className="block w-full text-[10px] text-text-muted file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition cursor-pointer"
              />
            </div>
          </div>
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Cover
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e, setCover, setCoverBase64)}
                className="block w-full text-[10px] text-text-muted file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: ABOUT */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:info-bold" className="text-primary" />
          About Business
        </h3>
        <textarea
          rows="3"
          className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
          placeholder="Describe your business services and values..."
          {...formik.getFieldProps("description")}
        />
      </div>

      {/* SECTION 3: ADDRESS */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:map-pin-line-bold" className="text-primary" />
          Location
        </h3>
        <div className="backdrop-blur-xl p-4 rounded-2xl border border-muted shadow-inner space-y-4">
          <div className="flex gap-2 p-1 bg-muted/30 rounded-lg w-fit">
            <button
              type="button"
              onClick={() => formik.setFieldValue("addressMode", "search")}
              className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                formik.values.addressMode === "search"
                  ? "bg-primary text-white shadow-md scale-105"
                  : "text-text-muted hover:text-text"
              }`}
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => formik.setFieldValue("addressMode", "manual")}
              className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                formik.values.addressMode === "manual"
                  ? "bg-primary text-white shadow-md scale-105"
                  : "text-text-muted hover:text-text"
              }`}
            >
              Manual
            </button>
          </div>

          {formik.values.addressMode === "search" ? (
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
              placeholder="Type to search business address..."
              {...formik.getFieldProps("addressSearch")}
            />
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <input
                className="col-span-2 bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
                placeholder="Street Address"
                {...formik.getFieldProps("street")}
              />
              <input
                className="bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
                placeholder="City"
                {...formik.getFieldProps("city")}
              />
              <input
                className="bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
                placeholder="Region / State"
                {...formik.getFieldProps("region")}
              />
              <input
                className="bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
                placeholder="ZIP / Postal"
                {...formik.getFieldProps("postalCode")}
              />
              <input
                className="bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
                placeholder="Country"
                {...formik.getFieldProps("country")}
              />
            </div>
          )}
        </div>
      </div>

      {/* SECTION 4: LINKS */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Icon icon="ph:link-bold" className="text-primary" />
            Links & Contacts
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
                <select
                  className="bg-muted/50 p-2 rounded-lg border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-xs appearance-none cursor-pointer w-[120px]"
                  value={link.type}
                  onChange={(e) => updateLink(i, "type", e.target.value)}
                >
                  {BUSINESS_LINK_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <input
                  className="flex-1 bg-muted/50 p-2 rounded-lg border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-xs font-bold"
                  placeholder="Display Label (e.g. Call Us)"
                  value={link.label}
                  onChange={(e) => updateLink(i, "label", e.target.value)}
                />
              </div>
              <input
                className="w-full bg-muted/50 p-2 rounded-lg border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-xs font-mono"
                placeholder="Link or Phone Value..."
                value={link.value}
                onChange={(e) => updateLink(i, "value", e.target.value)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 5: DESIGN */}
      <div className="space-y-4 pt-4 border-t border-border-strong/50">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:palette-bold" className="text-primary" />
          Theme Colors
        </h3>
        <div className="grid grid-cols-2 gap-6 bg-muted/20 p-4 rounded-2xl border border-muted">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Primary
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ backgroundColor: primaryColor }}
                onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
              />
              <button
                type="button"
                onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
                className="text-[10px] font-bold text-primary hover:underline"
              >
                {showPrimaryPicker ? "Done" : "Change"}
              </button>
            </div>
            {showPrimaryPicker && (
              <div className="absolute z-20 mt-3">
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
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Secondary
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ backgroundColor: secondaryColor }}
                onClick={() => setShowSecondaryPicker(!showSecondaryPicker)}
              />
              <button
                type="button"
                onClick={() => setShowSecondaryPicker(!showSecondaryPicker)}
                className="text-[10px] font-bold text-primary hover:underline"
              >
                {showSecondaryPicker ? "Done" : "Change"}
              </button>
            </div>
            {showSecondaryPicker && (
              <div className="absolute z-20 mt-3">
                <div
                  className="fixed inset-0"
                  onClick={() => setShowSecondaryPicker(false)}
                />
                <div className="relative">
                  <SketchPicker
                    color={secondaryColor}
                    onChange={(c) => setSecondaryColor(c.hex)}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SAVE BUTTON */}
      <Button
        variant="primary"
        size="lg"
        fullWidth
        onClick={handleSaveAndGenerate}
        disabled={isSaving}
        loading={isSaving}
      >
        {isSaving
          ? "Saving..."
          : generatedLink
            ? "Link Generated!"
            : "Save & Generate Link"}
      </Button>

      {generatedLink && (
        <div className="p-4 rounded-lg border border-muted backdrop-blur-xl wrap-break-word text-sm text-center shadow-xl">
          <p className="text-text-muted mb-1">Share this link:</p>
          <a
            href={generatedLink}
            target="_blank"
            className="text-primary font-mono hover:underline"
          >
            {generatedLink}
          </a>
        </div>
      )}
    </div>
  );
};

export default BusinessForm;
