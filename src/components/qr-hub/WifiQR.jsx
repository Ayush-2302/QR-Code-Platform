"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Icon } from "@iconify/react";
import WifiPreview from "./previews/WifiPreview";
import WifiForm from "./qr-forms/WifiForm";

export default function WifiQR() {
  const [primaryColor, setPrimaryColor] = useState("#527ac9");
  const [logo, setLogo] = useState(null); // Preview URL
  const [logoBase64, setLogoBase64] = useState(null); // Save data
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [formError, setFormError] = useState(null);

  const formik = useFormik({
    initialValues: {
      ssid: "",
      password: "",
      encryption: "WPA", // WPA, WEP, nopass
      hidden: false,
    },
    validationSchema: Yup.object({
      ssid: Yup.string().required("Network Name (SSID) is required"),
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
    setFormError(null);
    if (!formik.isValid || !formik.values.ssid) {
      setFormError("Please enter a Network Name (SSID).");
      return;
    }
    setIsSaving(true);

    const payload = {
      type: "wifi",
      name: `WiFi: ${formik.values.ssid}`,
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
        setFormError(data.error || "Failed to save WiFi QR.");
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
      primaryColor,
      logo,
    },
    content: {
      ...formik.values,
    },
  };

  const qrValue = generatedLink || "";

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:wifi-high-bold" className="text-primary" />
        WiFi QR Builder
      </h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <WifiForm
          formik={formik}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
          formError={formError}
          setFormError={setFormError}
          primaryColor={primaryColor}
          setPrimaryColor={setPrimaryColor}
          logo={logo}
          handleLogoUpload={handleLogoUpload}
          removeLogo={removeLogo}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <WifiPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
