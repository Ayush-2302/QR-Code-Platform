"use client";

import React from "react";
import { Icon } from "@iconify/react";
import Button from "../../ui/Button";

const SmsForm = ({
  formik,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
}) => {
  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar max-h-[90vh] overflow-y-auto custom-scrollbar">
      <h2 className="text-2xl font-bold text-text mb-4 flex items-center gap-2">
        <Icon icon="ph:chat-circle-dots-bold" className="text-primary" />
        SMS Details
      </h2>

      <div className="space-y-4">
        <div>
          <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block flex items-center gap-2">
            <Icon icon="ph:phone-bold" className="text-primary" />
            Phone Number *
          </label>
          <input
            className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
            placeholder="+1 123 456 7890"
            {...formik.getFieldProps("phone")}
          />
          {formik.touched.phone && formik.errors.phone && (
            <p className="text-danger text-[10px] mt-1 font-medium">
              {formik.errors.phone}
            </p>
          )}
        </div>

        <div>
          <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block flex items-center gap-2">
            <Icon icon="ph:envelope-open-bold" className="text-primary" />
            Message (Optional)
          </label>
          <textarea
            rows="4"
            className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-medium"
            placeholder="Enter message..."
            {...formik.getFieldProps("message")}
          />
        </div>
      </div>

      {/* Save */}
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
            ? "Saving SMS Details..."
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

export default SmsForm;
