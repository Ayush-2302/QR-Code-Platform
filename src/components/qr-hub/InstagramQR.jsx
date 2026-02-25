"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import toast from "react-hot-toast";
import * as Yup from "yup";
import InstagramPreview from "./previews/InstagramPreview";
import InstagramForm from "./qr-forms/InstagramForm";
import { Icon } from "@iconify/react";

export default function InstagramQR() {
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  const formik = useFormik({
    initialValues: {
      username: "",
      description: "",
    },
    validationSchema: Yup.object({
      username: Yup.string().required("Username is required"),
    }),
    onSubmit: () => {},
  });

  const handleSaveAndGenerate = async () => {
    if (!formik.isValid || !formik.values.username) {
      toast.error("Please enter an Instagram Username.");
      return;
    }
    setIsSaving(true);

    const payload = {
      type: "instagram",
      name: `IG: @${formik.values.username}`,
      design: {
        // Just default gradient for now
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
    content: {
      ...formik.values,
    },
  };
  const directUrl = formik.values.username
    ? `https://instagram.com/${formik.values.username.replace("@", "")}`
    : "";
  const qrValue = generatedLink || directUrl || "";

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:instagram-logo-bold" className="text-purple-400" />
        Instagram QR Builder
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <InstagramForm
          formik={formik}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <InstagramPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
