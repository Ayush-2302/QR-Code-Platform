"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";
import Alert from "../../ui/Alert";

const CouponForm = ({
  formik,
  isSaving,
  generatedLink,
  handleImageUpload,
  handleSaveAndGenerate,
  formError,
}) => {
  const [showPrimaryPicker, setShowPrimaryPicker] = useState(false);
  const [showSecondaryPicker, setShowSecondaryPicker] = useState(false);

  return (
    <div className="p-6 sm:p-7 rounded-2xl border border-muted backdrop-blur-xl shadow-xl space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
      {/* SECTION 1: BRANDING */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:storefront-bold" className="text-secondary" />
          Brand Identity
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Company Name *
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition text-text font-semibold"
              placeholder="Apex Electronics"
              {...formik.getFieldProps("company")}
            />
            {formik.touched.company && formik.errors.company && (
              <p className="text-danger text-[10px] mt-1 font-medium">
                {formik.errors.company}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Brand Image / Logo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="block w-full text-xs text-text-muted file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-secondary/10 file:text-secondary hover:file:bg-secondary/20 transition cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* SECTION 2: OFFER CONTENT */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:megaphone-simple-bold" className="text-secondary" />
          Offer details
        </h3>
        <div className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Coupon Title *
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition text-text"
              placeholder="Summer Flash Sale"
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
              rows="2"
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition text-text"
              placeholder="Get amazing discounts on all our new collections..."
              {...formik.getFieldProps("description")}
            />
          </div>
        </div>
      </div>

      {/* SECTION 3: COUPON SPECIFICS */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:tag-bold" className="text-secondary" />
          Discount & Code
        </h3>
        <div className="backdrop-blur-xl p-5 rounded-2xl border border-muted shadow-inner space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
                Discount *
              </label>
              <input
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-secondary transition text-text font-bold"
                placeholder="e.g. 50% OFF"
                {...formik.getFieldProps("discount")}
              />
              {formik.touched.discount && formik.errors.discount && (
                <p className="text-danger text-[10px] mt-1 font-medium">
                  {formik.errors.discount}
                </p>
              )}
            </div>
            <div>
              <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
                Code *
              </label>
              <input
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-secondary transition text-text font-mono"
                placeholder="SAVE50"
                {...formik.getFieldProps("couponCode")}
              />
              {formik.touched.couponCode && formik.errors.couponCode && (
                <p className="text-danger text-[10px] mt-1 font-medium">
                  {formik.errors.couponCode}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
                Valid Until
              </label>
              <input
                type="date"
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-secondary transition text-text"
                {...formik.getFieldProps("validUntil")}
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
                Button text
              </label>
              <input
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-secondary transition text-text"
                placeholder="Claim Rewards"
                {...formik.getFieldProps("buttonLabel")}
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: CALL TO ACTION */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:link-bold" className="text-secondary" />
          Links & Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Website URL
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-secondary transition text-text"
              placeholder="https://myshop.com"
              {...formik.getFieldProps("website")}
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Secondary Button
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-secondary transition text-text"
              placeholder="View Collection"
              {...formik.getFieldProps("ctaLabel")}
            />
          </div>
        </div>
      </div>

      {/* SECTION 5: DESIGN */}
      <div className="space-y-4 pt-4 border-t border-border-strong/50">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:palette-bold" className="text-secondary" />
          Branding Colors
        </h3>
        <div className="grid grid-cols-2 gap-6 bg-muted/20 p-5 rounded-2xl border border-muted">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Primary
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ backgroundColor: formik.values.primaryColor }}
                onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
              />
              <button
                type="button"
                onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
                className="text-[10px] font-bold text-secondary hover:underline"
              >
                {showPrimaryPicker ? "Done" : "Change"}
              </button>
            </div>
            {showPrimaryPicker && (
              <div className="absolute z-20 mt-3">
                <div
                  className="fixed inset-0"
                  onClick={() => setShowPrimaryPicker(false)}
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
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Accent
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ backgroundColor: formik.values.secondaryColor }}
                onClick={() => setShowSecondaryPicker(!showSecondaryPicker)}
              />
              <button
                type="button"
                onClick={() => setShowSecondaryPicker(!showSecondaryPicker)}
                className="text-[10px] font-bold text-secondary hover:underline"
              >
                {showSecondaryPicker ? "Done" : "Change"}
              </button>
            </div>
            {showSecondaryPicker && (
              <div className="absolute z-20 mt-3">
                <div
                  className="fixed inset-0"
                  onClick={() => setShowSecondaryPicker(false)}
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
        <div className="p-4 rounded-lg border border-muted backdrop-blur-xl text-center wrap-break-word mt-4 shadow-xl">
          <Alert
            type="success"
            message="Coupon QR ready!"
            className="mb-2 border-none bg-secondary text-success"
          />
          <p className="text-text-muted text-sm mb-1">Shareable Link:</p>
          <a
            href={generatedLink}
            target="_blank"
            className="text-secondary hover:underline"
          >
            {generatedLink}
          </a>
        </div>
      )}
    </div>
  );
};

export default CouponForm;
