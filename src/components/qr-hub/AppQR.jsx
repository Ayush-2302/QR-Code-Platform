"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { SketchPicker } from "react-color";
import { useFormik } from "formik";
import * as Yup from "yup";
import Button from "../ui/Button";
import { Icon } from "@iconify/react";
import AppPreview from "./previews/AppPreview";
import AppForm from "./qr-forms/AppForm";
import toast from "react-hot-toast";

const AppQR = () => {
  //  COLORS
  const [primaryColor, setPrimaryColor] = useState("#527ac9");
  const [secondaryColor, setSecondaryColor] = useState("#7ec09f");

  // FONT
  const [selectedFont, setSelectedFont] = useState("GT Walsheim Pro");
  const fontOptions = [
    "GT Walsheim Pro",
    "Arial",
    "Helvetica",
    "Times New Roman",
    "Courier New",
    "Verdana",
    "Georgia",
    "Palatino",
    "Garamond",
    "Comic Sans MS",
  ];

  //  LOGO
  const [logo, setLogo] = useState(null); // URL for preview
  const [logoBase64, setLogoBase64] = useState(null); // Base64 for saving

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogo(URL.createObjectURL(file));

      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoBase64(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogo(null);
    setLogoBase64(null);
  };

  // GENERATED LINK STATE
  const [generatedLink, setGeneratedLink] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // VALIDATION SCHEMA
  const validationSchema = Yup.object({
    appName: Yup.string().required("App name is required"),
    developer: Yup.string(),
    description: Yup.string(),
    website: Yup.string().url("Invalid URL"),
    google: Yup.string().url("Invalid URL"),
    apple: Yup.string().url("Invalid URL"),
    amazon: Yup.string().url("Invalid URL"),
  });

  // FORMIK
  const formik = useFormik({
    initialValues: {
      appName: "",
      developer: "",
      description: "",
      website: "",
      google: "",
      apple: "",
      amazon: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form data", values);
    },
  });

  // INPUT FIELDS CONFIGURATION
  const inputFields = [
    {
      name: "appName",
      label: "App Name",
      placeholder: "e.g. My App",
      type: "text",
    },
    {
      name: "developer",
      label: "Developer",
      placeholder: "e.g. Acme Corp",
      type: "text",
    },
    {
      name: "description",
      label: "Description",
      placeholder: "e.g. Download our app for exclusive features...",
      as: "textarea",
      rows: 3,
    },
    {
      name: "website",
      label: "Website",
      placeholder: "https://example.com",
      type: "url",
    },
    {
      name: "google",
      label: "Google Play URL",
      placeholder: "https://play.google.com/...",
      type: "url",
    },
    {
      name: "apple",
      label: "App Store URL",
      placeholder: "https://apps.apple.com/...",
      type: "url",
    },
    {
      name: "amazon",
      label: "Amazon Store URL",
      placeholder: "https://amazon.com/...",
      type: "url",
    },
  ];

  // Derived Logic
  const storeLinks = [
    formik.values.google && { type: "Google", url: formik.values.google },
    formik.values.apple && { type: "Apple", url: formik.values.apple },
    formik.values.amazon && { type: "Amazon", url: formik.values.amazon },
  ].filter(Boolean);

  const isReady = formik.values.appName.trim() !== "" && storeLinks.length > 0;

  // HANDLE SAVE
  const handleSaveAndGenerate = useCallback(async () => {
    if (!isReady) return;
    setIsSaving(true);

    const payload = {
      ...formik.values,
      primaryColor,
      secondaryColor,
      logo: logoBase64 || logo, // fallback to blob url if base64 missing (won't work for db but safe for now)
      font: selectedFont,
    };

    try {
      const res = await fetch("/api/save-app-qr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        // Construct the full URL
        const fullUrl = `${window.location.origin}/view/${data.id}`;
        setGeneratedLink(fullUrl);
      } else {
        toast.error("Failed to save: " + data.error);
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred while saving.");
    } finally {
      setIsSaving(false);
    }
  }, [
    formik.values,
    primaryColor,
    secondaryColor,
    logoBase64,
    logo,
    isReady,
    selectedFont,
  ]);

  useEffect(() => {
    const handler = setTimeout(() => {
      handleSaveAndGenerate();
    }, 5000);

    return () => {
      clearTimeout(handler);
    };
  }, [
    formik.values,
    primaryColor,
    secondaryColor,
    logoBase64,
    handleSaveAndGenerate,
    selectedFont,
  ]);

  const qrValue = useMemo(() => {
    if (generatedLink) return generatedLink;
    if (!isReady) return "";
    return formik.values.website || storeLinks[0]?.url || "";
  }, [generatedLink, formik.values.website, storeLinks, isReady]);

  return (
    <>
      <div className="min-h-screen p-10 ">
        <h1 className="text-4xl font-bold mb-10 text-center text-text">
          App Download QR Builder
        </h1>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/*  LEFT PANEL  */}
          <AppForm
            primaryColor={primaryColor}
            setPrimaryColor={setPrimaryColor}
            secondaryColor={secondaryColor}
            setSecondaryColor={setSecondaryColor}
            selectedFont={selectedFont}
            setSelectedFont={setSelectedFont}
            fontOptions={fontOptions}
            formik={formik}
            inputFields={inputFields}
            handleLogoUpload={handleLogoUpload}
            logo={logo}
            removeLogo={removeLogo}
            handleSaveAndGenerate={handleSaveAndGenerate}
            isSaving={isSaving}
            generatedLink={generatedLink}
            isReady={isReady}
          />

          {/*  RIGHT PREVIEW  */}
          <div className="flex justify-center sticky top-10 h-fit">
            <AppPreview
              logo={logo}
              appName={formik.values.appName}
              developer={formik.values.developer}
              description={formik.values.description}
              storeLinks={storeLinks}
              primaryColor={primaryColor}
              secondaryColor={secondaryColor}
              qrValue={qrValue}
              isReady={isReady || !!generatedLink}
              qrName={formik.values.appName}
              selectedFont={selectedFont}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AppQR;
