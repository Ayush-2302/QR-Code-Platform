"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import MenuPreview from "./previews/MenuPreview";
import MenuForm from "./qr-forms/MenuForm";
import { Icon } from "@iconify/react";

export default function MenuQR() {
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [formError, setFormError] = useState(null);

  const formik = useFormik({
    initialValues: {
      primaryColor: "#527ac9",
      name: "",
      description: "",
      image: "",
      categories: [
        {
          name: "Starters",
          description: "",
          items: [
            {
              name: "Soup of the day",
              description: "Freshly made",
              price: "$5.00",
              allergens: [],
            },
          ],
        },
      ],
      cta: "Order Now",
      ctaUrl: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Restaurant Name is required"),
    }),
    onSubmit: () => {},
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        formik.setFieldValue("image", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Section Management
  const addCategory = () => {
    const newCats = [
      ...formik.values.categories,
      { name: "", description: "", items: [] },
    ];
    formik.setFieldValue("categories", newCats);
  };

  const removeCategory = (idx) => {
    const newCats = formik.values.categories.filter((_, i) => i !== idx);
    formik.setFieldValue("categories", newCats);
  };

  const updateCategory = (idx, field, val) => {
    const newCats = [...formik.values.categories];
    newCats[idx][field] = val;
    formik.setFieldValue("categories", newCats);
  };

  // Items Management
  const addItem = (catIdx) => {
    const newCats = [...formik.values.categories];
    newCats[catIdx].items.push({
      name: "",
      description: "",
      price: "",
      allergens: [],
    });
    formik.setFieldValue("categories", newCats);
  };

  const removeItem = (catIdx, itemIdx) => {
    const newCats = [...formik.values.categories];
    newCats[catIdx].items = newCats[catIdx].items.filter(
      (_, i) => i !== itemIdx,
    );
    formik.setFieldValue("categories", newCats);
  };

  const updateItem = (catIdx, itemIdx, field, val) => {
    const newCats = [...formik.values.categories];
    newCats[catIdx].items[itemIdx][field] = val;
    formik.setFieldValue("categories", newCats);
  };

  const toggleAllergen = (catIdx, itemIdx, allergen) => {
    const newCats = [...formik.values.categories];
    const items = newCats[catIdx].items;
    const currentAllergens = items[itemIdx].allergens || [];
    if (currentAllergens.includes(allergen)) {
      items[itemIdx].allergens = currentAllergens.filter((a) => a !== allergen);
    } else {
      items[itemIdx].allergens = [...currentAllergens, allergen];
    }
    formik.setFieldValue("categories", newCats);
  };

  const handleSaveAndGenerate = async () => {
    setFormError(null);
    if (!formik.isValid || !formik.dirty) {
      const errors = await formik.validateForm();
      if (Object.keys(errors).length > 0) {
        setFormError("Please fill in all required fields.");
        return;
      }
    }

    setIsSaving(true);
    const payload = {
      type: "menu",
      name: `Menu: ${formik.values.name}`,
      design: {
        primaryColor: formik.values.primaryColor,
      },
      content: {
        ...formik.values,
      },
    };

    try {
      const res = await fetch("/api/save-qr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setGeneratedLink(data.qrUrl);
      } else {
        setFormError(data.error || "Failed to save Menu QR.");
      }
    } catch (e) {
      console.error(e);
      setFormError("Error saving.");
    } finally {
      setIsSaving(false);
    }
  };

  const previewData = {
    design: {
      primaryColor: formik.values.primaryColor,
    },
    content: {
      ...formik.values,
    },
  };

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:bowl-food-bold" className="text-primary" />
        Menu QR Builder
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <MenuForm
          formik={formik}
          formError={formError}
          setFormError={setFormError}
          handleImageUpload={handleImageUpload}
          addCategory={addCategory}
          removeCategory={removeCategory}
          updateCategory={updateCategory}
          addItem={addItem}
          removeItem={removeItem}
          updateItem={updateItem}
          toggleAllergen={toggleAllergen}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <MenuPreview data={previewData} qrValue={generatedLink} />
        </div>
      </div>
    </div>
  );
}
