"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import toast from "react-hot-toast";
import * as Yup from "yup";
import WhatsAppPreview from "./previews/WhatsAppPreview";
import WhatsAppForm from "./qr-forms/WhatsAppForm";
import { Icon } from "@iconify/react";

export default function WhatsAppQR() {
  const [primaryColor, setPrimaryColor] = useState("#25D366");
  const [logo, setLogo] = useState(null); // Preview URL
  const [logoBase64, setLogoBase64] = useState(null); // Save data
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  const formik = useFormik({
    initialValues: {
      countryCode: "+91",
      phone: "",
      message: "",
    },
    validationSchema: Yup.object({
      phone: Yup.string().required("Phone number is required"),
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
    if (!formik.isValid || !formik.values.phone) {
      toast.error("Please enter a Phone Number.");
      return;
    }
    setIsSaving(true);

    const payload = {
      type: "whatsapp",
      name: `WA: ${formik.values.phone}`,
      design: {
        primaryColor,
        logo: logoBase64 || logo,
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
    design: {
      primaryColor,
      logo,
    },
    content: {
      ...formik.values,
    },
  };

  // Direct URL for builder QR preview (pre-save)
  const cleanedPhone = formik.values.phone
    ? formik.values.phone.replace(/\D/g, "")
    : "";
  const code = formik.values.countryCode
    ? formik.values.countryCode.replace("+", "")
    : "91";
  const encodedMsg = formik.values.message
    ? encodeURIComponent(formik.values.message)
    : "";

  const directUrl = cleanedPhone
    ? `https://wa.me/${code}${cleanedPhone}?text=${encodedMsg}`
    : "";

  const qrValue = generatedLink || directUrl || "";

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:whatsapp-logo-bold" className="text-success" />
        WhatsApp QR Builder
      </h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <WhatsAppForm
          formik={formik}
          primaryColor={primaryColor}
          setPrimaryColor={setPrimaryColor}
          logo={logo}
          handleLogoUpload={handleLogoUpload}
          removeLogo={removeLogo}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <WhatsAppPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
