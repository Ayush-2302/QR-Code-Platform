"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";

const FacebookForm = ({
  formik,
  bgColor,
  setBgColor,
  bgImage,
  handleBgUpload,
  removeBg,
  fbLogo,
  handleLogoUpload,
  removeLogo,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
}) => {
  const [showBgColorPicker, setShowBgColorPicker] = useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar max-h-[90vh] overflow-y-auto custom-scrollbar">
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Background Image */}
          <div>
            <label className="text-sm font-medium text-text-muted mb-2 flex items-center gap-2">
              <Icon icon="ph:image-bold" />
              Background Image
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleBgUpload}
                className="block w-full text-xs text-text-muted file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition cursor-pointer"
              />
              {bgImage && (
                <div className="mt-3 flex items-center justify-between p-2 bg-success/10 rounded-lg border border-success/20">
                  <span className="text-[10px] font-bold text-success uppercase tracking-wider flex items-center gap-1">
                    <Icon icon="ph:check-circle-fill" />
                    Uploaded
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={removeBg}
                    className="text-danger hover:text-danger-hover text-[10px] h-6 px-2"
                  >
                    Remove
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Facebook Logo/Bust */}
          <div>
            <label className="text-sm font-medium text-text-muted mb-2 flex items-center gap-2">
              <Icon icon="ph:user-circle-bold" />
              Profile / Logo Image
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="block w-full text-xs text-text-muted file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-500/10 file:text-blue-500 hover:file:bg-blue-500/20 transition cursor-pointer"
              />
              {fbLogo && (
                <div className="mt-3 flex items-center justify-between p-2 bg-success/10 rounded-lg border border-success/20">
                  <span className="text-[10px] font-bold text-success uppercase tracking-wider flex items-center gap-1">
                    <Icon icon="ph:check-circle-fill" />
                    Uploaded
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={removeLogo}
                    className="text-danger hover:text-danger-hover text-[10px] h-6 px-2"
                  >
                    Remove
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Background Color */}
        {!bgImage && (
          <div>
            <label className="text-sm font-medium text-text-muted mb-2 flex items-center gap-2">
              <Icon icon="ph:palette-bold" />
              Fallback Background Color
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ backgroundColor: bgColor }}
                onClick={() => setShowBgColorPicker(!showBgColorPicker)}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowBgColorPicker(!showBgColorPicker)}
                className="text-primary"
              >
                {showBgColorPicker ? "Close Picker" : "Select Color"}
              </Button>
            </div>
            {showBgColorPicker && (
              <div className="absolute z-20 mt-2">
                <div
                  className="fixed inset-0"
                  onClick={() => setShowBgColorPicker(false)}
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
        )}

        {/* Content Details */}
        <div className="space-y-4 pt-2">
          <h3 className="text-xs font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
            <span className="h-px w-4 bg-border-strong" />
            Page Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
                Facebook URL *
              </label>
              <input
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
                placeholder="https://facebook.com/yourpage"
                {...formik.getFieldProps("fbUrl")}
              />
              {formik.touched.fbUrl && formik.errors.fbUrl && (
                <p className="text-danger text-[10px] mt-1 font-medium">
                  {formik.errors.fbUrl}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
                Title *
              </label>
              <input
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
                placeholder="My Facebook Page"
                {...formik.getFieldProps("title")}
              />
              {formik.touched.title && formik.errors.title && (
                <p className="text-danger text-[10px] mt-1 font-medium">
                  {formik.errors.title}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
                Description (Optional)
              </label>
              <textarea
                rows="3"
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
                placeholder="Connect with us on Facebook..."
                {...formik.getFieldProps("description")}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Save */}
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
        <div className="p-4 rounded-lg border border-muted backdrop-blur-xl text-center wrap-break-word shadow-xl">
          <p className="text-text-muted text-sm mb-1">Shareable Link:</p>
          <a
            href={generatedLink}
            target="_blank"
            className="text-primary hover:underline"
          >
            {generatedLink}
          </a>
        </div>
      )}
    </div>
  );
};

export default FacebookForm;
