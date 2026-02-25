"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";

const CONTACT_TYPES = [
  "Phone",
  "Mobile",
  "Work Phone",
  "Email",
  "Website",
  "LinkedIn",
  "Instagram",
  "Facebook",
  "Twitter",
  "WhatsApp",
  "Telegram",
  "Skype",
  "YouTube",
  "TikTok",
  "GitHub",
  "Other",
];

const VCardForm = ({
  formik,
  primaryColor,
  setPrimaryColor,
  secondaryColor,
  setSecondaryColor,
  handleImageUpload,
  addContact,
  removeContact,
  updateContact,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
}) => {
  const [showPrimaryPicker, setShowPrimaryPicker] = useState(false);
  const [showSecondaryPicker, setShowSecondaryPicker] = useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      {/* SECTION 1: PERSONAL PROFILE */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:user-bold" className="text-primary" />
          Personal Profile
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Given Name *
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="John"
              {...formik.getFieldProps("givenName")}
            />
            {formik.touched.givenName && formik.errors.givenName && (
              <p className="text-danger text-[10px] mt-1 font-medium">
                {formik.errors.givenName}
              </p>
            )}
          </div>
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Family Name
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="Doe"
              {...formik.getFieldProps("familyName")}
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
            Profile Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="block w-full text-[10px] text-text-muted file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition cursor-pointer"
          />
        </div>
      </div>

      {/* SECTION 2: WORK INFO */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:briefcase-bold" className="text-primary" />
          Work Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Company
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="Acme Inc."
              {...formik.getFieldProps("company")}
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Job Title
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="Product Designer"
              {...formik.getFieldProps("jobTitle")}
            />
          </div>
        </div>
      </div>

      {/* SECTION 3: SUMMARY */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:text-align-left-bold" className="text-primary" />
          Summary / Bio
        </h3>
        <textarea
          rows="3"
          className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-medium"
          placeholder="Tell people a bit about yourself..."
          {...formik.getFieldProps("summary")}
        />
      </div>

      {/* SECTION 4: ADDRESS */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:map-pin-bold" className="text-primary" />
          Address
        </h3>
        <div className="backdrop-blur-xl p-4 rounded-2xl border border-muted shadow-inner space-y-4 bg-muted/10">
          <div className="flex gap-2 p-1 bg-muted/30 rounded-lg w-fit">
            <button
              type="button"
              onClick={() => formik.setFieldValue("addressMode", "search")}
              className={`px-4 py-1.5 rounded-md text-[10px] font-bold transition-all ${
                formik.values.addressMode === "search"
                  ? "bg-primary text-white shadow-md scale-105"
                  : "text-text-muted hover:text-text hover:bg-muted/50"
              }`}
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => formik.setFieldValue("addressMode", "manual")}
              className={`px-4 py-1.5 rounded-md text-[10px] font-bold transition-all ${
                formik.values.addressMode === "manual"
                  ? "bg-primary text-white shadow-md scale-105"
                  : "text-text-muted hover:text-text hover:bg-muted/50"
              }`}
            >
              Manual
            </button>
          </div>

          {formik.values.addressMode === "search" ? (
            <input
              className="w-full bg-muted/10 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text font-semibold"
              placeholder="Type to search address..."
              {...formik.getFieldProps("addressSearch")}
            />
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <input
                className="col-span-2 bg-muted/10 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text font-semibold"
                placeholder="Street Address"
                {...formik.getFieldProps("addressManual.street")}
              />
              <input
                className="bg-muted/10 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text font-semibold"
                placeholder="City"
                {...formik.getFieldProps("addressManual.city")}
              />
              <input
                className="bg-muted/10 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text font-semibold"
                placeholder="Region / State"
                {...formik.getFieldProps("addressManual.region")}
              />
              <input
                className="bg-muted/10 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text font-semibold font-mono"
                placeholder="ZIP / Postal"
                {...formik.getFieldProps("addressManual.postalCode")}
              />
              <input
                className="bg-muted/10 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text font-semibold"
                placeholder="Country"
                {...formik.getFieldProps("addressManual.country")}
              />
            </div>
          )}
        </div>
      </div>

      {/* SECTION 5: CONTACTS */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Icon icon="ph:phone-bold" className="text-primary" />
            Contact Channels
          </span>
          <button
            type="button"
            onClick={addContact}
            className="text-[10px] bg-primary/10 text-primary px-3 py-1 rounded-full hover:bg-primary/20 transition font-bold"
          >
            + Add New
          </button>
        </h3>

        <div className="space-y-3">
          {formik.values.contacts.map((c, i) => (
            <div
              key={i}
              className="flex gap-3 group animate-in fade-in slide-in-from-left-2 duration-300 items-start"
            >
              <div className="relative w-[120px]">
                <select
                  className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-xs appearance-none cursor-pointer"
                  value={c.type}
                  onChange={(e) => updateContact(i, "type", e.target.value)}
                >
                  {CONTACT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <Icon
                  icon="ph:caret-down-bold"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none text-xs"
                />
              </div>
              <input
                className="flex-1 bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-sm font-bold"
                placeholder="Value..."
                value={c.value}
                onChange={(e) => updateContact(i, "value", e.target.value)}
              />
              <button
                type="button"
                onClick={() => removeContact(i)}
                className="p-3 text-danger hover:bg-danger/10 rounded-xl transition opacity-0 group-hover:opacity-100 shrink-0"
              >
                <Icon icon="ph:trash-bold" className="text-lg" />
              </button>
            </div>
          ))}
          <div className="flex items-center gap-3 pl-1 pt-1">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                className="w-4 h-4 rounded-md border-border-strong bg-muted/50 text-primary focus:ring-primary accent-primary transition"
                checked={formik.values.addContactTop}
                onChange={(e) =>
                  formik.setFieldValue("addContactTop", e.target.checked)
                }
              />
              <span className="text-[11px] font-bold text-text-muted group-hover:text-text transition uppercase tracking-wider">
                Show "Add to Contacts" button at top
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* SECTION 6: THEME DESIGN */}
      <div className="space-y-4 pt-4 border-t border-border-strong/50">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:palette-bold" className="text-primary" />
          Theme & Branding
        </h3>
        <div className="grid grid-cols-2 gap-6 bg-muted/20 p-4 rounded-2xl border border-muted">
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
              <button
                type="button"
                onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
                className="text-[10px] font-bold text-primary hover:underline uppercase"
              >
                {showPrimaryPicker ? "Close" : "Change"}
              </button>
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
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Secondary Color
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
                className="text-[10px] font-bold text-primary hover:underline uppercase"
              >
                {showSecondaryPicker ? "Close" : "Change"}
              </button>
            </div>
            {showSecondaryPicker && (
              <div className="absolute z-10 mt-3">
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
            ? "Saving vCard..."
            : generatedLink
              ? "Changes Saved!"
              : "Save & Generate QR"}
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

export default VCardForm;
