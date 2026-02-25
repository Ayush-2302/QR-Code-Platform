"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";

const WebsiteForm = ({
  formik,
  primaryColor,
  setPrimaryColor,
  logo,
  handleLogoUpload,
  removeLogo,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
  isReady,
}) => {
  const [showColorPicker, setShowColorPicker] = useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-bold text-text-muted mb-2 flex items-center gap-2 uppercase tracking-wider">
            <Icon icon="ph:link-bold" className="text-primary" />
            Website URL *
          </label>
          <input
            name="url"
            placeholder="E.g. https://www.mywebsite.com/"
            className={`w-full bg-muted/50 p-3 rounded-xl border outline-none focus:ring-2 focus:ring-primary transition text-text font-semibold ${
              formik.touched.url && formik.errors.url
                ? "border-danger ring-danger/20"
                : "border-border-strong focus:border-primary"
            }`}
            {...formik.getFieldProps("url")}
          />
          {formik.touched.url && formik.errors.url && (
            <p className="text-danger text-[10px] mt-1 font-medium">
              {formik.errors.url}
            </p>
          )}
        </div>

        <div className="border-t border-muted pt-6 space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Icon icon="ph:palette-bold" className="text-xl" />
            </div>
            <h2 className="text-2xl font-bold text-text">Branding & Logo</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Color Picker */}
            <div>
              <label className="text-sm font-bold text-text-muted mb-3 flex items-center gap-2 uppercase tracking-wider">
                Theme Color
              </label>
              <div className="flex items-center gap-3 bg-muted/20 p-4 rounded-xl border border-muted">
                <div
                  className="w-12 h-12 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                  style={{ background: primaryColor }}
                  onClick={() => setShowColorPicker(!showColorPicker)}
                />
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-text-muted uppercase">
                    {primaryColor}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowColorPicker(!showColorPicker)}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    {showColorPicker ? "Close Picker" : "Select Color"}
                  </button>
                </div>
              </div>
              {showColorPicker && (
                <div className="mt-2 absolute z-20">
                  <div
                    className="fixed inset-0"
                    onClick={() => setShowColorPicker(false)}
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

            {/* Logo Upload */}
            <div>
              <label className="text-sm font-bold text-text-muted mb-3 flex items-center gap-2 uppercase tracking-wider">
                Upload Logo
              </label>
              {!logo ? (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-muted rounded-xl bg-muted/20 hover:bg-muted/30 transition cursor-pointer group">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Icon
                      icon="ph:cloud-arrow-up-bold"
                      className="text-3xl text-text-muted group-hover:text-primary transition"
                    />
                    <p className="text-xs font-bold text-text-muted mt-2 uppercase tracking-tighter">
                      Logo JPG/PNG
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
                <div className="relative w-full h-32 rounded-xl overflow-hidden border border-muted group shadow-inner bg-muted/10">
                  <img
                    src={logo}
                    alt="Logo"
                    className="w-full h-full object-contain p-2"
                  />
                  <button
                    onClick={removeLogo}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-danger text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Icon icon="ph:x-bold" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-2">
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
            ? "Saving Website QR..."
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
            Scan the QR code to visit your website.
          </p>
        </div>
      )}
    </div>
  );
};

export default WebsiteForm;
