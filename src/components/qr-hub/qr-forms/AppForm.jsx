"use client";

import React, { useState } from "react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";
import { Icon } from "@iconify/react";

const AppForm = ({
  primaryColor,
  setPrimaryColor,
  secondaryColor,
  setSecondaryColor,
  selectedFont,
  setSelectedFont,
  fontOptions,
  formik,
  inputFields,
  handleLogoUpload,
  logo,
  removeLogo,
  handleSaveAndGenerate,
  isSaving,
  generatedLink,
  isReady,
}) => {
  const [showPrimaryPicker, setShowPrimaryPicker] = useState(false);
  const [showSecondaryPicker, setShowSecondaryPicker] = useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      {/* 1. App Details Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Icon icon="ph:app-store-logo-bold" className="text-xl" />
          </div>
          <h2 className="text-2xl font-bold text-text">App Details</h2>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {inputFields.map((field) => (
            <div key={field.name}>
              <label className="text-sm font-bold text-text-muted mb-2 flex items-center gap-2 uppercase tracking-wider">
                {field.label} {field.name === "appName" && "*"}
              </label>
              {field.as === "textarea" ? (
                <textarea
                  name={field.name}
                  rows={field.rows || 3}
                  placeholder={field.placeholder}
                  className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
                  {...formik.getFieldProps(field.name)}
                />
              ) : (
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  className={`w-full bg-muted/50 p-3 rounded-xl border outline-none focus:ring-2 focus:ring-primary transition text-text font-semibold ${
                    formik.touched[field.name] && formik.errors[field.name]
                      ? "border-danger ring-danger/20"
                      : "border-border-strong focus:border-primary"
                  }`}
                  {...formik.getFieldProps(field.name)}
                />
              )}
              {formik.touched[field.name] && formik.errors[field.name] && (
                <p className="text-danger text-[10px] mt-1 font-medium">
                  {formik.errors[field.name]}
                </p>
              )}
            </div>
          ))}
        </form>
      </div>

      {/* 2. Branding & Logo Section */}
      <div className="border-t border-muted pt-8 space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Icon icon="ph:palette-bold" className="text-xl" />
          </div>
          <h2 className="text-2xl font-bold text-text">Branding & Logo</h2>
        </div>

        {/* Font selection */}
        <div>
          <label className="text-sm font-bold text-text-muted mb-3 flex items-center gap-2 uppercase tracking-wider">
            Typography
          </label>
          <div className="relative">
            <select
              value={selectedFont}
              onChange={(e) => setSelectedFont(e.target.value)}
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text appearance-none cursor-pointer font-bold"
            >
              {fontOptions.map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
            <Icon
              icon="ph:caret-down-bold"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Primary Color */}
          <div>
            <label className="text-sm font-bold text-text-muted mb-3 flex items-center gap-2 uppercase tracking-wider">
              Primary Color
            </label>
            <div className="flex items-center gap-3 bg-muted/20 p-4 rounded-xl border border-muted">
              <div
                className="w-12 h-12 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ background: primaryColor }}
                onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
              />
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-text-muted uppercase">
                  {primaryColor}
                </span>
                <button
                  type="button"
                  onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
                  className="text-xs font-bold text-primary hover:underline text-left"
                >
                  {showPrimaryPicker ? "Close Picker" : "Select Color"}
                </button>
              </div>
            </div>
            {showPrimaryPicker && (
              <div className="mt-2 absolute z-20">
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

          {/* Secondary Color */}
          <div>
            <label className="text-sm font-bold text-text-muted mb-3 flex items-center gap-2 uppercase tracking-wider">
              Secondary Color
            </label>
            <div className="flex items-center gap-3 bg-muted/20 p-4 rounded-xl border border-muted">
              <div
                className="w-12 h-12 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ background: secondaryColor }}
                onClick={() => setShowSecondaryPicker(!showSecondaryPicker)}
              />
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-text-muted uppercase">
                  {secondaryColor}
                </span>
                <button
                  type="button"
                  onClick={() => setShowSecondaryPicker(!showSecondaryPicker)}
                  className="text-xs font-bold text-primary hover:underline text-left"
                >
                  {showSecondaryPicker ? "Close Picker" : "Select Color"}
                </button>
              </div>
            </div>
            {showSecondaryPicker && (
              <div className="mt-2 absolute z-20">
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

        {/* Logo Upload */}
        <div>
          <label className="text-sm font-bold text-text-muted mb-3 flex items-center gap-2 uppercase tracking-wider">
            Upload App Logo
          </label>
          {!logo ? (
            <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-muted rounded-2xl bg-muted/20 hover:bg-muted/30 transition cursor-pointer group">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Icon
                  icon="ph:cloud-arrow-up-bold"
                  className="text-4xl text-text-muted group-hover:text-primary transition"
                />
                <p className="text-sm font-bold text-text-muted mt-3 uppercase tracking-tighter">
                  Drop image here or click to upload
                </p>
                <p className="text-[10px] text-text-subtle mt-1 uppercase tracking-widest">
                  JPG, PNG or SVG (Max 2MB)
                </p>
              </div>
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleLogoUpload}
              />
            </label>
          ) : (
            <div className="relative w-full h-36 rounded-2xl overflow-hidden border border-muted group shadow-inner bg-muted/10">
              <img
                src={logo}
                alt="Logo"
                className="w-full h-full object-contain p-4"
              />
              <button
                onClick={removeLogo}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-danger text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all opacity-0 group-hover:opacity-100"
              >
                <Icon icon="ph:x-bold" className="text-lg" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="pt-4">
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleSaveAndGenerate}
          disabled={!isReady || isSaving}
          loading={isSaving}
          className="py-4 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Icon
            icon={generatedLink ? "ph:check-circle-bold" : "ph:qr-code-bold"}
            className="mr-2 text-xl"
          />
          {isSaving
            ? "Saving App QR..."
            : generatedLink
              ? "Changes Saved!"
              : "Save & Generate Link"}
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
            Scan the QR code to view your app download page.
          </p>
        </div>
      )}
    </div>
  );
};

export default AppForm;
