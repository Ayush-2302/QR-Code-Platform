"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { SketchPicker } from "react-color";
import AudioPreview from "./previews/AudioPreview";
import AudioForm from "./qr-forms/AudioForm";
import { Icon } from "@iconify/react";
import toast from "react-hot-toast";

export default function AudioQR() {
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

  // File uploads as base64
  const [uploadedAudio, setUploadedAudio] = useState([]);
  const [coverImage, setCoverImage] = useState(null);

  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      website: "",
      buttonText: "Listen Now",
      downloadOption: false,
      audioUrl: "", // legacy/external
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Audio Title is required"),
    }),
    onSubmit: () => {},
  });

  // --- HANDLERS ---
  const handleAudioUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 20 * 1024 * 1024) {
        // 20MB limit
        toast.error("File too large (Max 20MB). Please use a URL instead.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedAudio([reader.result]); // Keep only 1 audio file
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setCoverImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const removeAudio = () => setUploadedAudio([]);
  const removeCover = () => setCoverImage(null);

  const handleSaveAndGenerate = async () => {
    if (!formik.isValid || !formik.values.title) {
      toast.error("Please enter a Title.");
      return;
    }
    setIsSaving(true);

    const payload = {
      type: "audio",
      name: `Audio: ${formik.values.title}`,
      design: {
        primaryColor,
        secondaryColor,
        font: selectedFont,
      },
      content: {
        ...formik.values,
        uploadedAudio,
        coverImage,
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
    design: { primaryColor, secondaryColor, font: selectedFont },
    content: {
      ...formik.values,
      uploadedAudio,
      coverImage,
    },
  };

  const qrValue =
    generatedLink || formik.values.audioUrl || "https://example.com/audio";

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:music-notes-duotone" className="text-primary" />
        Audio QR Builder
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <AudioForm
          primaryColor={primaryColor}
          setPrimaryColor={setPrimaryColor}
          secondaryColor={secondaryColor}
          setSecondaryColor={setSecondaryColor}
          selectedFont={selectedFont}
          setSelectedFont={setSelectedFont}
          fontOptions={fontOptions}
          uploadedAudio={uploadedAudio}
          handleAudioUpload={handleAudioUpload}
          removeAudio={removeAudio}
          coverImage={coverImage}
          handleCoverUpload={handleCoverUpload}
          removeCover={removeCover}
          formik={formik}
          handleSaveAndGenerate={handleSaveAndGenerate}
          isSaving={isSaving}
          generatedLink={generatedLink}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <AudioPreview
            data={previewData}
            qrValue={qrValue}
            selectedFont={selectedFont}
          />
        </div>
      </div>
    </div>
  );
}
