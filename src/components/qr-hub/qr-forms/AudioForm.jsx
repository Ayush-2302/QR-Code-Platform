"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";

const AudioForm = ({
  primaryColor,
  setPrimaryColor,
  secondaryColor,
  setSecondaryColor,
  selectedFont,
  setSelectedFont,
  fontOptions,
  uploadedAudio,
  handleAudioUpload,
  removeAudio,
  coverImage,
  handleCoverUpload,
  removeCover,
  formik,
  handleSaveAndGenerate,
  isSaving,
  generatedLink,
}) => {
  const [showPrimaryPicker, setShowPrimaryPicker] = useState(false);
  const [showSecondaryPicker, setShowSecondaryPicker] = useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      {/* SECTION 1: AUDIO SOURCE */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:broadcast-bold" className="text-primary" />
          Audio Source
        </h3>

        <div className="bg-muted/10 p-5 rounded-2xl border border-muted space-y-5">
          <div className="space-y-3">
            <label className="text-[11px] font-bold text-text-muted uppercase block">
              Upload MP3/Audio File
            </label>
            <div className="relative group">
              <input
                type="file"
                accept="audio/*"
                onChange={handleAudioUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div
                className={`p-6 rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center gap-2 ${
                  uploadedAudio.length > 0
                    ? "border-primary bg-primary/5"
                    : "border-muted group-hover:border-primary/50"
                }`}
              >
                <Icon
                  icon={
                    uploadedAudio.length > 0
                      ? "ph:speaker-hifi-fill"
                      : "ph:cloud-arrow-up-bold"
                  }
                  className={`text-4xl ${uploadedAudio.length > 0 ? "text-primary" : "text-text-muted opacity-50"}`}
                />
                <div className="text-center">
                  <p className="text-xs font-bold text-text">
                    {uploadedAudio.length > 0
                      ? "Audio File Ready"
                      : "Click or drag to upload audio"}
                  </p>
                  <p className="text-[10px] text-text-muted mt-0.5">
                    Max size: 20MB (MP3, WAV, M4A)
                  </p>
                </div>
              </div>
            </div>
            {uploadedAudio.length > 0 && (
              <button
                type="button"
                onClick={removeAudio}
                className="text-[10px] font-bold text-danger hover:underline flex items-center gap-1 mx-auto"
              >
                <Icon icon="ph:trash-bold" />
                Remove Audio File
              </button>
            )}
          </div>

          <div className="relative flex items-center gap-4">
            <div className="h-px bg-border-strong grow" />
            <span className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">
              OR
            </span>
            <div className="h-px bg-border-strong grow" />
          </div>

          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              External Audio URL
            </label>
            <div className="relative group">
              <Icon
                icon="ph:music-note-bold"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors"
              />
              <input
                className="w-full bg-muted/50 pl-10 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
                placeholder="https://soundcloud.com/..."
                {...formik.getFieldProps("audioUrl")}
              />
            </div>
          </div>
        </div>

        <div
          className="flex items-center gap-3 bg-muted/20 p-4 rounded-xl border border-muted group cursor-pointer"
          onClick={() =>
            formik.setFieldValue(
              "downloadOption",
              !formik.values.downloadOption,
            )
          }
        >
          <div
            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${formik.values.downloadOption ? "bg-primary border-primary text-white" : "border-border-strong group-hover:border-primary"}`}
          >
            {formik.values.downloadOption && (
              <Icon icon="ph:check-bold" className="text-xs" />
            )}
          </div>
          <span className="text-sm font-medium text-text">
            Enable download option for visitors
          </span>
        </div>
      </div>

      {/* SECTION 2: BRANDING & TYPOGRAPHY */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:paint-brush-broad-bold" className="text-primary" />
          Branding & Typography
        </h3>

        <div className="bg-muted/10 p-5 rounded-2xl border border-muted space-y-6">
          <div className="grid grid-cols-2 gap-4">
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
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-text-muted">
                    {secondaryColor}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSecondaryPicker(!showSecondaryPicker)}
                    className="text-[9px] font-bold text-primary hover:underline text-left"
                  >
                    {showSecondaryPicker ? "Done" : "Change"}
                  </button>
                </div>
              </div>
              {showSecondaryPicker && (
                <div className="absolute z-60 mt-3">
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

          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Select Typography
            </label>
            <select
              value={selectedFont}
              onChange={(e) => setSelectedFont(e.target.value)}
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text font-semibold"
            >
              {fontOptions.map((font) => (
                <option key={font} value={font}>
                  {font}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-[11px] font-bold text-text-muted uppercase block">
              Album/Audio Cover
            </label>
            <div className="flex items-center gap-4">
              <div className="relative group shrink-0">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div
                  className={`w-20 h-20 rounded-2xl border-2 border-dashed flex items-center justify-center transition-all ${
                    coverImage
                      ? "border-solid border-primary"
                      : "border-muted group-hover:border-primary/50"
                  }`}
                >
                  {coverImage ? (
                    <img
                      src={coverImage}
                      className="w-full h-full object-cover rounded-[14px]"
                    />
                  ) : (
                    <Icon
                      icon="ph:image-bold"
                      className="text-2xl text-text-muted opacity-50"
                    />
                  )}
                </div>
                {coverImage && (
                  <button
                    type="button"
                    onClick={removeCover}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-danger text-white rounded-full flex items-center justify-center text-[10px] shadow-lg scale-0 group-hover:scale-100 transition-transform"
                  >
                    <Icon icon="ph:x-bold" />
                  </button>
                )}
              </div>
              <div className="text-xs text-text-muted font-medium">
                Upload an image to show as the background or album art.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: AUDIO INFO */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:info-bold" className="text-primary" />
          Audio Details
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Audio Title *
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="e.g. My Podcast Episode #1"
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
              rows="3"
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
              placeholder="Tell your listeners about this track..."
              {...formik.getFieldProps("description")}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
                External Website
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
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
                placeholder="Listen Now"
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
            ? "Generating Audio Link..."
            : generatedLink
              ? "Changes Saved!"
              : "Save & Generate QR"}
        </Button>
        {!uploadedAudio.length && !formik.values.audioUrl && (
          <p className="text-[10px] text-danger text-center mt-2 font-bold uppercase animate-pulse">
            Please upload an audio file or provide a URL
          </p>
        )}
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
            Scanning the QR will take users to your audio player page.
          </p>
        </div>
      )}
    </div>
  );
};

export default AudioForm;
