"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { SketchPicker } from "react-color";
import CouponPreview from "./previews/CouponPreview";
import CouponForm from "./qr-forms/CouponForm";
import { Icon } from "@iconify/react";

export default function CouponQR() {
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [formError, setFormError] = useState(null);

  const formik = useFormik({
    initialValues: {
      primaryColor: "#527ac9",
      secondaryColor: "#7ec09f",
      // Content
      company: "",
      title: "",
      description: "",
      badge: "",
      buttonLabel: "Get coupon",
      // Coupon
      couponCode: "",
      discount: "",
      validUntil: "",
      terms: "",
      // CTA
      ctaLabel: "View More",
      ctaLink: "",
      // Location (Simplified for now - just one string or address mode)
      address: "",
      // Imagery
      image: "", // We can use handleImage upload logic similar to others if needed, or text input
    },
    validationSchema: Yup.object({
      company: Yup.string().required("Company name is required"),
      title: Yup.string().required("Title is required"),
      couponCode: Yup.string().required("Coupon code is required"),
      discount: Yup.string().required(
        "Discount amount is required (e.g. 20% OFF)",
      ),
    }),
    onSubmit: () => {},
  });

  // Handle Image Upload (Generic helper, can be improved with real upload later)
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

  const handleSaveAndGenerate = async () => {
    setFormError(null);
    if (!formik.isValid || !formik.dirty) {
      // Force validate
      const errors = await formik.validateForm();
      if (Object.keys(errors).length > 0) {
        setFormError("Please fill in all required fields.");
        return;
      }
    }

    setIsSaving(true);
    const payload = {
      type: "coupon",
      name: `Coupon: ${formik.values.title}`,
      design: {
        primaryColor: formik.values.primaryColor,
        secondaryColor: formik.values.secondaryColor,
      },
      content: {
        ...formik.values,
        // Map specific fields if needed
        logo: formik.values.image, // Using image as logo/main image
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
        setFormError(data.error || "Failed to save Coupon QR.");
      }
    } catch (e) {
      console.error(e);
      setFormError("Error saving.");
    } finally {
      setIsSaving(false);
    }
  };

  // Prepare data for preview
  const previewData = {
    design: {
      primaryColor: formik.values.primaryColor,
      secondaryColor: formik.values.secondaryColor,
    },
    content: {
      ...formik.values,
      logo: formik.values.image,
    },
  };

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:ticket-bold" className="text-secondary" />
        Coupon QR Builder
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <CouponForm
          formik={formik}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleImageUpload={handleImageUpload}
          handleSaveAndGenerate={handleSaveAndGenerate}
          formError={formError}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <CouponPreview data={previewData} qrValue={generatedLink} />
        </div>
      </div>
    </div>
  );
}
