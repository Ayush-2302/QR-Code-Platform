"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";

const ImagesForm = ({
  formik,
  primaryColor,
  setPrimaryColor,
  images,
  handleImageUpload,
  removeImage,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
}) => {
  const [showPrimaryPicker, setShowPrimaryPicker] = useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      {/* SECTION 1: GALLERY IDENTITY */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:identification-card-bold" className="text-primary" />
          Gallery Identity
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Gallery Title *
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="e.g. Summer Vacation / Product Catalog"
              {...formik.getFieldProps("galleryTitle")}
            />
            {formik.touched.galleryTitle && formik.errors.galleryTitle && (
              <p className="text-danger text-[10px] mt-1 font-medium">
                {formik.errors.galleryTitle}
              </p>
            )}
          </div>

          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Description
            </label>
            <textarea
              rows="3"
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
              placeholder="Share a short description of this gallery..."
              {...formik.getFieldProps("galleryDescription")}
            />
          </div>

          <div className="bg-muted/10 p-4 rounded-2xl border border-muted space-y-3">
            <label className="text-[11px] font-bold text-text-muted uppercase block">
              Accent Color
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ backgroundColor: primaryColor }}
                onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
              />
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-text-muted">
                  {primaryColor}
                </span>
                <button
                  type="button"
                  onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
                  className="text-[9px] font-bold text-primary hover:underline text-left"
                >
                  {showPrimaryPicker ? "Done" : "Change"}
                </button>
              </div>
            </div>
            {showPrimaryPicker && (
              <div className="absolute z-60 mt-3">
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

      {/* SECTION 2: IMAGES & GALLERY */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:images-bold" className="text-primary" />
          Images & Gallery
        </h3>

        <div className="bg-muted/10 p-5 rounded-2xl border border-muted space-y-4">
          <label className="text-[11px] font-bold text-text-muted uppercase block">
            Upload Gallery Images
          </label>
          <div className="relative group">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="p-6 rounded-xl border-2 border-dashed border-muted group-hover:border-primary/50 transition-all flex flex-col items-center justify-center gap-2">
              <Icon
                icon="ph:cloud-arrow-up-bold"
                className="text-4xl text-text-muted opacity-50"
              />
              <div className="text-center">
                <p className="text-xs font-bold text-text">
                  Click or drag images to upload
                </p>
                <p className="text-[10px] text-text-muted mt-0.5">
                  Supports: JPG, PNG, WEBP
                </p>
              </div>
            </div>
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 pt-2">
              {images.map((img, i) => (
                <div key={i} className="relative group aspect-square">
                  <img
                    src={img}
                    alt={`Gallery item ${i}`}
                    className="w-full h-full object-cover rounded-xl border border-border-strong shadow-sm transition-transform group-hover:scale-[1.02]"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-danger text-white rounded-full flex items-center justify-center text-[10px] shadow-lg scale-0 group-hover:scale-100 transition-transform"
                  >
                    <Icon icon="ph:x-bold" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Website / Button */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
            External Website (Optional)
          </label>
          <input
            className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
            placeholder="https://..."
            {...formik.getFieldProps("website")}
          />
        </div>
        <div>
          <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
            Button Text
          </label>
          <input
            className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
            placeholder="View Gallery"
            {...formik.getFieldProps("buttonText")}
          />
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

export default ImagesForm;
