"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Icon } from "@iconify/react";
import VideoPreview from "./previews/VideoPreview";
import VideoForm from "./qr-forms/VideoForm";
import toast from "react-hot-toast";

export default function VideoQR() {
  const [primaryColor, setPrimaryColor] = useState("#527ac9");
  const [uploadedVideos, setUploadedVideos] = useState([]); // Base64 strings
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  const formik = useFormik({
    initialValues: {
      videoUrl: "",
      company: "",
      title: "",
      description: "",
      buttonText: "Watch Video",
      showVideoDirectly: true,
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Video Title is required"),
    }),
    onSubmit: () => {},
  });

  // --- HANDLERS ---
  const handleVideoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        // 10MB limit
        toast.error(
          "File too large (Max 10MB). Please use a YouTube/Vimeo URL instead.",
        );
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedVideos([reader.result]); // Keep only 1 video for now
      };
      reader.readAsDataURL(file);
    }
  };

  const removeVideo = () => {
    setUploadedVideos([]);
    // also clear file input if possible, but state is enough
  };

  const handleSaveAndGenerate = async () => {
    if (!formik.isValid || !formik.values.title) {
      toast.error("Please enter a Video Title.");
      return;
    }
    setIsSaving(true);

    const payload = {
      type: "video",
      name: `Video: ${formik.values.title}`,
      design: {
        primaryColor,
      },
      content: {
        ...formik.values,
        uploadedVideos, // array of base64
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
      uploadedVideos,
    },
  };

  const qrValue = generatedLink || formik.values.videoUrl || "";

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:video-duotone" className="text-primary" />
        Video QR Builder
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <VideoForm
          formik={formik}
          primaryColor={primaryColor}
          setPrimaryColor={setPrimaryColor}
          uploadedVideos={uploadedVideos}
          handleVideoUpload={handleVideoUpload}
          removeVideo={removeVideo}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <VideoPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
