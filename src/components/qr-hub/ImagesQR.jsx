"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { SketchPicker } from "react-color";
import ImagesPreview from "./previews/ImagesPreview";
import ImagesForm from "./qr-forms/ImagesForm";
import { Icon } from "@iconify/react";
import toast from "react-hot-toast";

export default function ImagesQR() {
  const [primaryColor, setPrimaryColor] = useState("#527ac9");
  const [images, setImages] = useState([]); // Base64 strings
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  const formik = useFormik({
    initialValues: {
      galleryTitle: "",
      galleryDescription: "",
      website: "",
      buttonText: "View Gallery",
    },
    validationSchema: Yup.object({
      galleryTitle: Yup.string().required("Gallery Title is required"),
    }),
    onSubmit: () => {},
  });

  // --- HANDLERS ---
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      Promise.all(
        files.map((file) => {
          return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
        }),
      ).then((base64List) => {
        setImages((prev) => [...prev, ...base64List]);
      });
    }
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSaveAndGenerate = async () => {
    if (!formik.isValid || !formik.values.galleryTitle) {
      toast.error("Please enter a Gallery Title.");
      return;
    }
    setIsSaving(true);

    const payload = {
      type: "images",
      name: `Gallery: ${formik.values.galleryTitle}`,
      design: {
        primaryColor,
      },
      content: {
        ...formik.values,
        images, // Persist base64 images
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
        toast.error("Failed to save: " + data.error);
      }
    } catch (e) {
      console.error(e);
      toast.error("Error saving. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const previewData = {
    design: { primaryColor },
    content: {
      ...formik.values,
      images,
    },
  };

  const qrValue = generatedLink || formik.values.website || "";

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:images-duotone" className="text-primary" />
        Image Gallery QR Builder
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <ImagesForm
          formik={formik}
          primaryColor={primaryColor}
          setPrimaryColor={setPrimaryColor}
          images={images}
          handleImageUpload={handleImageUpload}
          removeImage={removeImage}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <ImagesPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
