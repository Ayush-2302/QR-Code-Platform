"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import QRPDFPreview from "./previews/QRPDFPreview";
import QRPDFForm from "./qr-forms/QRPDFForm";
import { Icon } from "@iconify/react";
import toast from "react-hot-toast";

export default function QRPDF() {
  // --- DESIGN STATE ---
  const [primaryColor, setPrimaryColor] = useState("#7EC09F");
  const [secondaryColor, setSecondaryColor] = useState("#000000"); // Font color
  const [logo, setLogo] = useState(null);

  // --- PDF FILE STATE ---
  const [pdfBase64, setPdfBase64] = useState(null);
  const [pdfName, setPdfName] = useState("");

  // --- API STATE ---
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  // --- FORMIK ---
  const formik = useFormik({
    initialValues: {
      company: "",
      title: "",
      description: "",
      website: "",
      font: "Inter",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("PDF Title is required"),
    }),
    onSubmit: () => {},
  });

  // --- HANDLERS ---
  const handlePdfUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPdfName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPdfBase64(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogo(URL.createObjectURL(file));
      const reader = new FileReader();
      reader.onloadend = () => setLogo(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSaveAndGenerate = async () => {
    if (!formik.isValid || !formik.values.title) return;
    setIsSaving(true);

    const payload = {
      type: "pdf",
      name: formik.values.title,
      design: {
        primaryColor, // Theme Color
        secondaryColor, // Font Color
        logo, // Base64 logo
        font: formik.values.font,
      },
      content: {
        ...formik.values,
        pdfBase64, // The actual PDF file (Base64)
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

  // Preview Data Construction
  const previewData = {
    content: {
      ...formik.values,
      pdfBase64, // Use local base64 for preview
    },
    design: {
      primaryColor,
      secondaryColor,
      logo,
      font: formik.values.font,
    },
  };

  const qrValue = generatedLink || "";

  return (
    <div className="min-h-screen p-8 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center tracking-wide text-text">
        PDF QR Builder
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* LEFT FORM */}
        <QRPDFForm
          formik={formik}
          primaryColor={primaryColor}
          setPrimaryColor={setPrimaryColor}
          secondaryColor={secondaryColor}
          setSecondaryColor={setSecondaryColor}
          handleLogoUpload={handleLogoUpload}
          pdfBase64={pdfBase64}
          pdfName={pdfName}
          handlePdfUpload={handlePdfUpload}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <QRPDFPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
