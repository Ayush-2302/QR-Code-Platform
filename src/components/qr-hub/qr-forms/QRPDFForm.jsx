"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";

const QRPDFForm = ({
  formik,
  primaryColor,
  setPrimaryColor,
  secondaryColor,
  setSecondaryColor,
  handleLogoUpload,
  pdfBase64,
  pdfName,
  handlePdfUpload,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
}) => {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showFontColorPicker, setShowFontColorPicker] = useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar max-h-[90vh] overflow-y-auto custom-scrollbar">
      <h2 className="text-2xl font-bold text-text mb-6 flex items-center gap-2">
        <Icon icon="ph:file-pdf" className="text-primary" />
        Configure PDF
      </h2>

      {/* PDF UPLOAD */}
      <div>
        <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
          Upload PDF *
        </label>
        <input
          type="file"
          accept="application/pdf"
          onChange={handlePdfUpload}
          className="w-full bg-muted/50 p-2 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold text-sm file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer"
        />
        {pdfName && (
          <p className="text-[10px] text-primary mt-1.5 ml-1 font-bold">
            Selected: {pdfName}
          </p>
        )}
      </div>

      {/* COLORS */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
            Theme Color
          </label>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
              style={{ background: primaryColor }}
              onClick={() => setShowColorPicker(!showColorPicker)}
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowColorPicker(!showColorPicker)}
              className="text-[10px] font-bold"
            >
              {showColorPicker ? "Done" : "Change"}
            </Button>
          </div>
          {showColorPicker && (
            <div className="absolute z-10 mt-2">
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
        <div>
          <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
            Font Color
          </label>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
              style={{ background: secondaryColor }}
              onClick={() => setShowFontColorPicker(!showFontColorPicker)}
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowFontColorPicker(!showFontColorPicker)}
              className="text-[10px] font-bold"
            >
              {showFontColorPicker ? "Done" : "Change"}
            </Button>
          </div>
          {showFontColorPicker && (
            <div className="absolute z-10 mt-2">
              <div
                className="fixed inset-0"
                onClick={() => setShowFontColorPicker(false)}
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

      {/* LOGO */}
      <div>
        <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
          Logo
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleLogoUpload}
          className="w-full bg-muted/50 p-2 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold text-sm file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer"
        />
      </div>

      {/* TEXT FIELDS */}
      <div>
        <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
          Company Name
        </label>
        <input
          name="company"
          placeholder="e.g. Acme Corp"
          className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
          {...formik.getFieldProps("company")}
        />
      </div>

      <div>
        <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
          PDF Title *
        </label>
        <input
          name="title"
          placeholder="e.g. Product Catalog"
          className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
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
          name="description"
          rows="3"
          placeholder="Download our latest catalog..."
          className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-medium"
          {...formik.getFieldProps("description")}
        />
      </div>

      <div>
        <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
          Website URL
        </label>
        <input
          name="website"
          className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-mono text-sm leading-none"
          placeholder="https://..."
          {...formik.getFieldProps("website")}
        />
      </div>

      <div>
        <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
          Font
        </label>
        <select
          name="font"
          className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-bold appearance-none cursor-pointer"
          {...formik.getFieldProps("font")}
        >
          <option value="Inter">Inter</option>
          <option value="Poppins">Poppins</option>
          <option value="Montserrat">Montserrat</option>
          <option value="Roboto">Roboto</option>
        </select>
      </div>

      {/* SAVE BUTTON */}
      <div className="pt-4">
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleSaveAndGenerate}
          disabled={isSaving || !pdfBase64}
          loading={isSaving}
          className="py-4 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Icon
            icon={generatedLink ? "ph:check-circle-bold" : "ph:qr-code-bold"}
            className="mr-2 text-xl"
          />
          {isSaving
            ? "Saving PDF..."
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
            Scan the QR code in the preview to test your PDF landing page.
          </p>
        </div>
      )}
    </div>
  );
};

export default QRPDFForm;
