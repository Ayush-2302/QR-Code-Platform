"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { SketchPicker } from "react-color";
import Button from "../../ui/Button";
import Alert from "../../ui/Alert";

const ALLERGENS = [
  "Cereals",
  "Crustaceans",
  "Eggs",
  "Fish",
  "Peanuts",
  "Soy",
  "Milk",
  "Nuts",
  "Celery",
  "Mustard",
  "Sesame",
  "Sulfites",
  "Lupins",
  "Molluscs",
];

const MenuForm = ({
  formik,
  formError,
  setFormError,
  handleImageUpload,
  addCategory,
  removeCategory,
  updateCategory,
  addItem,
  removeItem,
  updateItem,
  toggleAllergen,
  isSaving,
  generatedLink,
  handleSaveAndGenerate,
}) => {
  const [showPrimaryPicker, setShowPrimaryPicker] = useState(false);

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

      {/* SECTION 1: RESTAURANT INFO */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:fork-knife-bold" className="text-primary" />
          Restaurant Profile
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Restaurant Name *
            </label>
            <input
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-semibold"
              placeholder="e.g. La Bella Italia"
              {...formik.getFieldProps("name")}
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-danger text-[10px] mt-1 font-medium">
                {formik.errors.name}
              </p>
            )}
          </div>

          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-1.5 block">
              Description
            </label>
            <textarea
              rows="2"
              className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text"
              placeholder="Best authentic Italian in town..."
              {...formik.getFieldProps("description")}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-muted/10 p-4 rounded-2xl border border-muted">
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Cover Image
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="block w-full text-[10px] text-text-muted file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition cursor-pointer"
              />
            </div>
          </div>
          <div>
            <label className="text-[11px] font-bold text-text-muted uppercase mb-2 block">
              Theme Color
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl border border-border-strong cursor-pointer shadow-sm hover:scale-105 transition"
                style={{ backgroundColor: formik.values.primaryColor }}
                onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
              />
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-text-muted">
                  {formik.values.primaryColor}
                </span>
                <button
                  type="button"
                  onClick={() => setShowPrimaryPicker(!showPrimaryPicker)}
                  className="text-[10px] font-bold text-primary hover:underline text-left"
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
                    color={formik.values.primaryColor}
                    onChange={(c) =>
                      formik.setFieldValue("primaryColor", c.hex)
                    }
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 2: MENU CATEGORIES */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Icon icon="ph:bookmark-bold" className="text-primary" />
            Menu Categories
          </span>
          <button
            type="button"
            onClick={addCategory}
            className="text-[10px] bg-primary/10 text-primary px-3 py-1 rounded-full hover:bg-primary/20 transition font-bold"
          >
            + Add Category
          </button>
        </h3>

        <div className="space-y-8">
          {formik.values.categories.map((cat, catIdx) => (
            <div
              key={catIdx}
              className="p-5 rounded-2xl bg-muted/10 border border-muted shadow-sm space-y-4 animate-in fade-in slide-in-from-right-2 duration-300"
            >
              <div className="flex justify-between items-center gap-4">
                <input
                  className="flex-1 bg-transparent border-b-2 border-primary/20 focus:border-primary outline-none font-bold text-xl text-text placeholder:text-text-muted/30 pb-1"
                  placeholder="Category Name (e.g. Starters)"
                  value={cat.name}
                  onChange={(e) =>
                    updateCategory(catIdx, "name", e.target.value)
                  }
                />
                <button
                  type="button"
                  onClick={() => removeCategory(catIdx)}
                  className="w-8 h-8 rounded-full bg-danger/10 text-danger flex items-center justify-center hover:bg-danger/20 transition"
                >
                  <Icon icon="ph:trash-bold" />
                </button>
              </div>

              <div className="space-y-4 pt-2">
                {cat.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="p-4 rounded-xl bg-surface/50 border border-muted shadow-inner space-y-3 relative group"
                  >
                    <button
                      type="button"
                      onClick={() => removeItem(catIdx, itemIdx)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-danger text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow-lg scale-0 group-hover:scale-100"
                    >
                      <Icon icon="ph:x-bold" className="text-xs" />
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <input
                          className="w-full bg-muted/50 p-2 rounded-lg text-sm border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text font-bold"
                          placeholder="Item Name"
                          value={item.name}
                          onChange={(e) =>
                            updateItem(catIdx, itemIdx, "name", e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <input
                          className="w-full bg-muted/50 p-2 rounded-lg text-sm border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text font-bold text-right"
                          placeholder="Price (e.g. $12)"
                          value={item.price}
                          onChange={(e) =>
                            updateItem(catIdx, itemIdx, "price", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <textarea
                      className="w-full bg-muted/50 p-2 rounded-lg text-xs border border-border-strong outline-none focus:ring-2 focus:ring-primary transition text-text"
                      placeholder="Ingredients or description..."
                      rows="1"
                      value={item.description}
                      onChange={(e) =>
                        updateItem(
                          catIdx,
                          itemIdx,
                          "description",
                          e.target.value,
                        )
                      }
                    />

                    <div className="flex flex-wrap gap-1.5 pt-1 border-t border-border-strong/30 mt-1">
                      {ALLERGENS.map((allergen) => (
                        <button
                          key={allergen}
                          type="button"
                          onClick={() =>
                            toggleAllergen(catIdx, itemIdx, allergen)
                          }
                          className={`px-2 py-0.5 rounded-full text-[9px] font-bold border transition-all ${
                            item.allergens?.includes(allergen)
                              ? "bg-primary/20 border-primary text-primary"
                              : "border-border-strong text-text-muted hover:border-text-muted"
                          }`}
                        >
                          {allergen}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => addItem(catIdx)}
                  className="w-full py-2.5 rounded-xl border-2 border-dashed border-border-strong text-text-muted hover:border-primary hover:text-primary transition-all text-sm font-bold flex items-center justify-center gap-2"
                >
                  <Icon icon="ph:plus-circle-bold" />
                  Add Item
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: CTA */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
          <Icon icon="ph:cursor-click-bold" className="text-primary" />
          Ordering / Call-to-Action
        </h3>
        <div className="backdrop-blur-xl p-4 rounded-2xl border border-muted shadow-inner bg-muted/20">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-text-muted uppercase mb-1 block">
                Button Text
              </label>
              <input
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-bold"
                placeholder="Order Now"
                {...formik.getFieldProps("cta")}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-text-muted uppercase mb-1 block">
                CTA Link
              </label>
              <input
                className="w-full bg-muted/50 p-3 rounded-xl border border-border-strong outline-none focus:ring-2 focus:ring-primary focus:border-primary transition text-text font-mono text-xs"
                placeholder="URL (e.g. UberEats link)"
                {...formik.getFieldProps("ctaUrl")}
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
            ? "Saving Menu..."
            : generatedLink
              ? "Changes Saved!"
              : "Generate Menu QR"}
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

export default MenuForm;
