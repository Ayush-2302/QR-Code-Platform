"use client";

import React from "react";
import { Icon } from "@iconify/react";
import Button from "../../ui/Button";
import Alert from "../../ui/Alert";

const LocationForm = ({
  formik,
  formError,
  setFormError,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
}) => {
  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      {formError && (
        <Alert
          type="error"
          message={formError}
          onClose={() => setFormError(null)}
          className="animate-in fade-in slide-in-from-top-2 duration-300 mb-4"
        />
      )}

      {/* SECTION 1: LOCATION DETAILS */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:map-pin-bold" className="text-primary" />
          Location Info
        </h3>

        <div className="bg-muted/10 p-5 rounded-2xl border border-muted space-y-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Location Name (Optional)
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="e.g. Acme HQ, My Sweet Home"
              {...formik.getFieldProps("locationName")}
            />
          </div>

          <div className="pt-2">
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Google Maps Address
            </label>
            <div className="relative group">
              <Icon
                icon="ph:buildings-bold"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors"
              />
              <input
                className="w-full bg-muted/50 pl-10 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
                placeholder="e.g. 1600 Amphitheatre Parkway, Mountain View, CA"
                {...formik.getFieldProps("address")}
              />
            </div>
            <p className="text-[10px] text-text-muted mt-1.5 ml-1 font-medium">
              Enter a full address for the best accuracy in search.
            </p>
          </div>
        </div>
      </div>

      <div className="relative flex items-center gap-4 py-2">
        <div className="h-px bg-border-strong grow" />
        <span className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">
          OR USE COORDINATES
        </span>
        <div className="h-px bg-border-strong grow" />
      </div>

      {/* SECTION 2: COORDINATES */}
      <div className="bg-muted/10 p-5 rounded-2xl border border-muted">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Latitude
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-mono text-sm leading-none"
              placeholder="37.422"
              {...formik.getFieldProps("latitude")}
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Longitude
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-mono text-sm leading-none"
              placeholder="-122.084"
              {...formik.getFieldProps("longitude")}
            />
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
            ? "Generating Location Link..."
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
            Users scanning the QR will be taken to this location on maps.
          </p>
        </div>
      )}
    </div>
  );
};

export default LocationForm;
