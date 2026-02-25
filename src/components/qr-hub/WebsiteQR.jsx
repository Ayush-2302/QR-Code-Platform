"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import toast from "react-hot-toast";
import * as Yup from "yup";
import { Icon } from "@iconify/react";
import WebsitePreview from "./previews/WebsitePreview";
import WebsiteForm from "./qr-forms/WebsiteForm";

export default function WebsiteQR() {
  const [primaryColor, setPrimaryColor] = useState("#527ac9");
  const [logo, setLogo] = useState(null); // Preview URL
  const [logoBase64, setLogoBase64] = useState(null); // Save data
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  const formik = useFormik({
    initialValues: {
      url: "",
    },
    validationSchema: Yup.object({
      url: Yup.string()
        .url("Enter a valid URL (https://...)")
        .required("URL is required"),
    }),
    onSubmit: () => {},
  });

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogo(URL.createObjectURL(file));
      const reader = new FileReader();
      reader.onloadend = () => setLogoBase64(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogo(null);
    setLogoBase64(null);
  };

  const handleSaveAndGenerate = async () => {
    if (!formik.isValid || !formik.values.url) return;
    setIsSaving(true);

    // Ensure URL has protocol if missing
    let finalUrl = formik.values.url;
    if (!finalUrl.startsWith("http")) {
      finalUrl = "https://" + finalUrl;
    }

    const payload = {
      type: "website",
      name: "Website QR",
      design: {
        primaryColor,
        logo: logoBase64 || logo,
      },
      content: {
        url: finalUrl,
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

  const isReady = formik.values.url && !formik.errors.url;

  // Construct preview data
  const previewData = {
    content: { url: formik.values.url },
    design: {
      primaryColor,
      logo,
    },
  };

  const qrValue = generatedLink || (isReady ? formik.values.url : "");

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:globe-bold" className="text-primary" />
        Website QR Builder
      </h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <WebsiteForm
          formik={formik}
          primaryColor={primaryColor}
          setPrimaryColor={setPrimaryColor}
          logo={logo}
          handleLogoUpload={handleLogoUpload}
          removeLogo={removeLogo}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
          isReady={isReady}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <WebsitePreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
