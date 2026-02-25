"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";
import Alert from "../../ui/Alert";

const LinksForm = ({
  formik,
  formError,
  setFormError,
  handleImageUpload,
  addLink,
  removeLink,
  updateLink,
  handleLinkImageUpload,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
}) => {
  const [showBgPicker, setShowBgPicker] = useState(false);
  const [showCardPicker, setShowCardPicker] = useState(false);
  const [showLinkColorPicker, setShowLinkColorPicker] = useState(false);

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

      {/* SECTION 1: PAGE DETAILS */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:id-badge-bold" className="text-primary" />
          Page Identity
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Page Title *
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="e.g. My Link Tree / Bio Page"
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
              Description / Bio
            </label>
            <textarea
              rows="3"
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
              placeholder="Share a short bio or what this page is about..."
              {...formik.getFieldProps("description")}
            />
          </div>

          <div className="bg-muted/10 p-4 rounded-2xl border border-muted">
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Profile/Logo Image
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="block w-full text-[10px] text-text-muted file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition cursor-pointer"
              />
              {formik.values.image && (
                <div className="mt-2 relative inline-block">
                  <img
                    src={formik.values.image}
                    alt="Logo preview"
                    className="w-16 h-16 rounded-xl object-cover border border-border-strong shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={() => formik.setFieldValue("image", "")}
                    className="absolute -top-2 -right-2 w-5 h-5 bg-danger text-white rounded-full flex items-center justify-center text-[10px] shadow-lg"
                  >
                    <Icon icon="ph:x-bold" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: LINKS MANAGER */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Icon icon="ph:list-bullets-bold" className="text-primary" />
            Links Manager
          </span>
          <button
            type="button"
            onClick={addLink}
            className="text-[10px] bg-primary/10 text-primary px-3 py-1 rounded-full hover:bg-primary/20 transition font-bold"
          >
            + Add New Link
          </button>
        </h3>

        <div className="space-y-4">
          {formik.values.links.map((link, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl bg-muted/10 border border-muted shadow-sm space-y-3 relative group animate-in slide-in-from-right-2 duration-300"
            >
              <button
                type="button"
                onClick={() => removeLink(index)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-danger text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow-lg scale-0 group-hover:scale-100"
              >
                <Icon icon="ph:trash-bold" className="text-xs" />
              </button>

              <div className="space-y-2">
                <input
                  className="w-full bg-muted/50 p-2.5 rounded-lg border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-xs font-bold"
                  placeholder="Link Label (e.g. My Website)"
                  value={link.text}
                  onChange={(e) => updateLink(index, "text", e.target.value)}
                />
                <div className="flex gap-2">
                  <div className="flex-1">
                    <input
                      className="w-full bg-muted/50 p-2.5 rounded-lg border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text text-xs font-mono"
                      placeholder="URL (https://...)"
                      value={link.url}
                      onChange={(e) => updateLink(index, "url", e.target.value)}
                    />
                  </div>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleLinkImageUpload(index, e)}
                      id={`link-img-${index}`}
                      className="hidden"
                    />
                    <label
                      htmlFor={`link-img-${index}`}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center cursor-pointer border transition-all ${
                        link.image
                          ? "bg-primary border-primary text-white"
                          : "bg-muted/50 border-border-strong text-text-muted hover:border-primary hover:text-primary"
                      }`}
                    >
                      <Icon
                        icon={link.image ? "ph:check-bold" : "ph:image-bold"}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {formik.values.links.length === 0 && (
            <div className="text-center py-10 rounded-2xl border-2 border-dashed border-muted text-text-muted">
              <Icon
                icon="ph:plus-circle-bold"
                className="mx-auto text-3xl mb-2 opacity-50"
              />
              <p className="text-xs font-medium">
                No links added yet. Click "+ Add New Link" to start.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 3: THEME & BRANDING */}
      <div className="space-y-4 pt-4 border-t border-border-strong/50">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:palette-bold" className="text-primary" />
          Theme & Branding
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-muted/20 p-5 rounded-2xl border border-muted">
          {/* Background Color */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-text-muted uppercase block">
              Background
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ backgroundColor: formik.values.primaryColor }}
                onClick={() => setShowBgPicker(!showBgPicker)}
              />
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-text-muted">
                  {formik.values.primaryColor}
                </span>
                <button
                  type="button"
                  onClick={() => setShowBgPicker(!showBgPicker)}
                  className="text-[9px] font-bold text-primary hover:underline text-left"
                >
                  {showBgPicker ? "Done" : "Change"}
                </button>
              </div>
            </div>
            {showBgPicker && (
              <div className="absolute z-60 mt-3">
                <div
                  className="fixed inset-0"
                  onClick={() => setShowBgPicker(false)}
                />
                <div className="relative">
                  <SketchPicker
                    color={formik.values.primaryColor}
                    onChange={(c) =>
                      formik.setFieldValue("primaryColor", c.hex)
                    }
                  />
                </div>
              </div>
            )}
          </div>

          {/* Card Color */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-text-muted uppercase block">
              Button BG
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ backgroundColor: formik.values.secondaryColor }}
                onClick={() => setShowCardPicker(!showCardPicker)}
              />
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-text-muted">
                  {formik.values.secondaryColor}
                </span>
                <button
                  type="button"
                  onClick={() => setShowCardPicker(!showCardPicker)}
                  className="text-[9px] font-bold text-primary hover:underline text-left"
                >
                  {showCardPicker ? "Done" : "Change"}
                </button>
              </div>
            </div>
            {showCardPicker && (
              <div className="absolute z-60 mt-3">
                <div
                  className="fixed inset-0"
                  onClick={() => setShowCardPicker(false)}
                />
                <div className="relative">
                  <SketchPicker
                    color={formik.values.secondaryColor}
                    onChange={(c) =>
                      formik.setFieldValue("secondaryColor", c.hex)
                    }
                  />
                </div>
              </div>
            )}
          </div>

          {/* Text Color */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-text-muted uppercase block">
              Text Color
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ backgroundColor: formik.values.accentColor }}
                onClick={() => setShowLinkColorPicker(!showLinkColorPicker)}
              />
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-text-muted">
                  {formik.values.accentColor}
                </span>
                <button
                  type="button"
                  onClick={() => setShowLinkColorPicker(!showLinkColorPicker)}
                  className="text-[9px] font-bold text-primary hover:underline text-left"
                >
                  {showLinkColorPicker ? "Done" : "Change"}
                </button>
              </div>
            </div>
            {showLinkColorPicker && (
              <div className="absolute z-60 mt-3">
                <div
                  className="fixed inset-0"
                  onClick={() => setShowLinkColorPicker(false)}
                />
                <div className="relative">
                  <SketchPicker
                    color={formik.values.accentColor}
                    onChange={(c) => formik.setFieldValue("accentColor", c.hex)}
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
            ? "Saving Page..."
            : generatedLink
              ? "Changes Saved!"
              : "Generate Links QR"}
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

export default LinksForm;
