"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { SketchPicker } from "react-color";
import FacebookPreview from "./previews/FacebookPreview";
import FacebookForm from "./qr-forms/FacebookForm";
import { Icon } from "@iconify/react";
import toast from "react-hot-toast";

export default function FacebookQR() {
  const [bgColor, setBgColor] = useState("#ffffff");

  // Base64 storage
  const [bgImage, setBgImage] = useState(null);
  const [fbLogo, setFbLogo] = useState(null);

  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  const formik = useFormik({
    initialValues: {
      fbUrl: "",
      title: "",
      description: "",
    },
    validationSchema: Yup.object({
      fbUrl: Yup.string().required("Facebook URL is required"),
      title: Yup.string().required("Title is required"),
    }),
    onSubmit: () => {},
  });

  // --- HANDLERS ---
  const handleBgUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setBgImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFbLogo(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const removeBg = () => setBgImage(null);
  const removeLogo = () => setFbLogo(null);

  const handleSaveAndGenerate = async () => {
    if (!formik.isValid || !formik.values.fbUrl) {
      toast.error("Please enter a Facebook URL and Title.");
      return;
    }
    setIsSaving(true);

    const payload = {
      type: "facebook",
      name: `FB: ${formik.values.title}`,
      design: {
        bgColor,
      },
      content: {
        ...formik.values,
        bgImage,
        fbLogo,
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
    design: { bgColor },
    content: {
      ...formik.values,
      bgImage,
      fbLogo,
    },
  };

  const qrValue = generatedLink || formik.values.fbUrl || "";

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:facebook-logo-bold" className="text-blue-500" />
        Facebook QR Builder
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <FacebookForm
          formik={formik}
          bgColor={bgColor}
          setBgColor={setBgColor}
          bgImage={bgImage}
          handleBgUpload={handleBgUpload}
          removeBg={removeBg}
          fbLogo={fbLogo}
          handleLogoUpload={handleLogoUpload}
          removeLogo={removeLogo}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <FacebookPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
