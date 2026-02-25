"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";

const VideoForm = ({
  formik,
  primaryColor,
  setPrimaryColor,
  uploadedVideos,
  handleVideoUpload,
  removeVideo,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
}) => {
  const [showPrimaryPicker, setShowPrimaryPicker] = useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      {/* SECTION 1: VIDEO SOURCE */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:play-circle-bold" className="text-primary" />
          Video Source
        </h3>

        <div className="bg-muted/10 p-5 rounded-2xl border border-muted space-y-5">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Video URL (YouTube/Vimeo)
            </label>
            <div className="relative group">
              <Icon
                icon="ph:link-bold"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors"
              />
              <input
                className="w-full bg-muted/50 pl-10 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
                placeholder="https://www.youtube.com/watch?v=..."
                {...formik.getFieldProps("videoUrl")}
              />
            </div>
          </div>

          <div className="relative flex items-center gap-4">
            <div className="h-px bg-border-strong grow" />
            <span className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">
              OR
            </span>
            <div className="h-px bg-border-strong grow" />
          </div>

          <div className="space-y-3">
            <label className="text-[11px] font-bold text-text-muted uppercase block">
              Upload Video File
            </label>
            <div className="relative group">
              <input
                type="file"
                accept="video/*"
                onChange={handleVideoUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div
                className={`p-6 rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center gap-2 ${
                  uploadedVideos.length > 0
                    ? "border-primary bg-primary/5"
                    : "border-muted group-hover:border-primary/50"
                }`}
              >
                <Icon
                  icon={
                    uploadedVideos.length > 0
                      ? "ph:video-fill"
                      : "ph:upload-simple-bold"
                  }
                  className={`text-4xl ${
                    uploadedVideos.length > 0
                      ? "text-primary"
                      : "text-text-muted opacity-50"
                  }`}
                />
                <div className="text-center">
                  <p className="text-xs font-bold text-text">
                    {uploadedVideos.length > 0
                      ? "Video Uploaded Successfully"
                      : "Click or drag to upload video"}
                  </p>
                  <p className="text-[10px] text-text-muted mt-0.5">
                    Max size: 10MB (MP4, MOV, AVI)
                  </p>
                </div>
              </div>
            </div>
            {uploadedVideos.length > 0 && (
              <button
                type="button"
                onClick={removeVideo}
                className="text-[10px] font-bold text-danger hover:underline flex items-center gap-1 mx-auto"
              >
                <Icon icon="ph:trash-bold" />
                Remove Uploaded Video
              </button>
            )}
          </div>
        </div>

        <div
          className="flex items-center gap-3 bg-muted/20 p-4 rounded-xl border border-muted group cursor-pointer"
          onClick={() =>
            formik.setFieldValue(
              "showVideoDirectly",
              !formik.values.showVideoDirectly,
            )
          }
        >
          <div
            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
              formik.values.showVideoDirectly
                ? "bg-primary border-primary text-white"
                : "border-border-strong group-hover:border-primary"
            }`}
          >
            {formik.values.showVideoDirectly && (
              <Icon icon="ph:check-bold" className="text-xs" />
            )}
          </div>
          <span className="text-sm font-medium text-text">
            Show video player directly on page
          </span>
        </div>
      </div>

      {/* SECTION 2: BRANDING & STYLE */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:palette-bold" className="text-primary" />
          Branding & Style
        </h3>

        <div className="bg-muted/10 p-5 rounded-2xl border border-muted space-y-4">
          <label className="text-[11px] font-bold text-text-muted uppercase block">
            Accent Color
          </label>
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
              style={{ backgroundColor: primaryColor }}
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
                {showPrimaryPicker ? "Done" : "Change Color"}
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

      {/* SECTION 3: VIDEO INFO */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:info-bold" className="text-primary" />
          Video Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Company Name
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="e.g. Acme Studio"
              {...formik.getFieldProps("company")}
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Video Title *
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="e.g. 2024 Product Launch"
              {...formik.getFieldProps("title")}
            />
            {formik.touched.title && formik.errors.title && (
              <p className="text-danger text-[10px] mt-1 font-medium">
                {formik.errors.title}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
            Description
          </label>
          <textarea
            rows="3"
            className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-medium"
            placeholder="Write a short description about this video..."
            {...formik.getFieldProps("description")}
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
            Action Button Text
          </label>
          <input
            className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
            placeholder="Watch Video"
            {...formik.getFieldProps("buttonText")}
          />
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
            ? "Generating Video QR..."
            : generatedLink
              ? "Changes Saved!"
              : "Save & Generate QR"}
        </Button>
        {!uploadedVideos.length && !formik.values.videoUrl && (
          <p className="text-[10px] text-danger text-center mt-2 font-bold uppercase animate-pulse">
            Please provide a video URL or upload a file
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
            Users scanning the QR will be taken to this video page.
          </p>
        </div>
      )}
    </div>
  );
};

export default VideoForm;
