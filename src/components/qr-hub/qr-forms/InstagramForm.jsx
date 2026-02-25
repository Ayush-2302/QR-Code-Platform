"use client";

import React from "react";
import { Icon } from "@iconify/react";
import Button from "../../ui/Button";

const InstagramForm = ({
  formik,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
}) => {
  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2 text-text">
        <Icon icon="ph:instagram" />
        Instagram Profile
      </h2>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-text-muted mb-2 flex items-center gap-2">
            <Icon icon="ph:user-bold" />
            Instagram Username *
          </label>
          <div className="flex items-center gap-2 bg-muted/50 p-3 rounded-xl border border-border-strong focus-within:ring-2 focus-within:ring-purple-400 transition">
            <span className="text-text-muted font-bold">@</span>
            <input
              className="bg-transparent w-full outline-none text-text"
              placeholder="yourusername"
              {...formik.getFieldProps("username")}
            />
          </div>
          {formik.touched.username && formik.errors.username && (
            <p className="text-danger text-xs mt-1">{formik.errors.username}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-text-muted mb-2 flex items-center gap-2">
            <Icon icon="ph:text-align-left-bold" />
            Profile Bio / Description (Optional)
          </label>
          <textarea
            rows="3"
            className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-purple-400 transition text-text"
            placeholder="Follow me for updates..."
            {...formik.getFieldProps("description")}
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
            className="text-pink-400 hover:underline font-medium"
          >
            {generatedLink}
          </a>
        </div>
      )}
    </div>
  );
};

export default InstagramForm;
