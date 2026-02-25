"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import toast from "react-hot-toast";
import * as Yup from "yup";
import { Icon } from "@iconify/react";
import SmsPreview from "./previews/SmsPreview";
import SmsForm from "./qr-forms/SmsForm";

export default function SmsQR() {
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  const formik = useFormik({
    initialValues: {
      phone: "",
      message: "",
    },
    validationSchema: Yup.object({
      phone: Yup.string().required("Phone number is required"),
    }),
    onSubmit: () => {},
  });

  const handleSaveAndGenerate = async () => {
    if (!formik.isValid || !formik.values.phone) {
      toast.error("Please enter a Phone Number.");
      return;
    }
    setIsSaving(true);

    const payload = {
      type: "sms",
      name: `SMS: ${formik.values.phone}`,
      design: {
        // Default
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

  const encodedMsg = formik.values.message
    ? encodeURIComponent(formik.values.message)
    : "";
  const directQr = formik.values.phone
    ? `SMSTO:${formik.values.phone}:${encodedMsg}`
    : "";

  const qrValue = generatedLink || directQr || "";

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:chat-circle-dots-bold" className="text-primary" />
        SMS QR Builder
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <SmsForm
          formik={formik}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <SmsPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
