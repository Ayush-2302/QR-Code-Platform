"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Icon } from "@iconify/react";
import SocialLinksPreview from "./previews/SocialLinksPreview";
import SocialLinksForm from "./qr-forms/SocialLinksForm";
import toast from "react-hot-toast";

export default function SocialLinksQR() {
  const [primaryColor, setPrimaryColor] = useState("#527ac9");
  const [images, setImages] = useState([]); // Base64 strings
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      links: [{ type: "Web", url: "", label: "" }],
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Title is required"),
    }),
    onSubmit: () => {},
  });

  // --- HANDLERS ---
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      // Convert all to base64
      Promise.all(
        files.map((file) => {
          return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
        }),
      ).then((base64Images) => {
        setImages((prev) => [...prev, ...base64Images]);
      });
    }
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const addLink = () => {
    const newLinks = [
      ...formik.values.links,
      { type: "Web", url: "", label: "" },
    ];
    formik.setFieldValue("links", newLinks);
  };

  const removeLink = (index) => {
    const newLinks = formik.values.links.filter((_, i) => i !== index);
    formik.setFieldValue("links", newLinks);
  };

  const updateLink = (index, field, value) => {
    const newLinks = [...formik.values.links];
    newLinks[index][field] = value;
    formik.setFieldValue("links", newLinks);
  };

  const handleSaveAndGenerate = async () => {
    if (!formik.isValid || !formik.values.title) {
      toast.error("Title is required.");
      return;
    }
    setIsSaving(true);

    const payload = {
      type: "social",
      name: `Social: ${formik.values.title}`,
      design: {
        primaryColor,
      },
      content: {
        ...formik.values,
        images, // Save base64 images array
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

  const qrValue = generatedLink || formik.values.links[0]?.url || "";

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:share-network-bold" className="text-primary" />
        Social Links QR Builder
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <SocialLinksForm
          formik={formik}
          primaryColor={primaryColor}
          setPrimaryColor={setPrimaryColor}
          images={images}
          handleImageUpload={handleImageUpload}
          removeImage={removeImage}
          addLink={addLink}
          removeLink={removeLink}
          updateLink={updateLink}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <SocialLinksPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
