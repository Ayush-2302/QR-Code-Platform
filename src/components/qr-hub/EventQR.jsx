"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import EventPreview from "./previews/EventPreview";
import EventForm from "./qr-forms/EventForm";
import { Icon } from "@iconify/react";

export default function EventQR() {
  const [bgColor, setBgColor] = useState("#ff4757"); // Primary Color
  const [coverImage, setCoverImage] = useState(null);

  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [formError, setFormError] = useState(null);

  const formik = useFormik({
    initialValues: {
      eventTitle: "",
      organizer: "",
      location: "",
      startDate: "",
      startTime: "",
      endDate: "",
      endTime: "",
      description: "",
      ticketUrl: "",
      buttonText: "Get Tickets",
    },
    validationSchema: Yup.object({
      eventTitle: Yup.string().required("Event Title is required"),
      startDate: Yup.string().required("Start Date is required"),
      ticketUrl: Yup.string().url("Must be a valid URL"),
    }),
    onSubmit: () => {},
  });

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setCoverImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const removeCover = () => setCoverImage(null);

  const handleSaveAndGenerate = async () => {
    setFormError(null);
    if (
      !formik.isValid ||
      !formik.values.eventTitle ||
      !formik.values.startDate
    ) {
      setFormError("Please fill in all required fields (Title, Start Date).");
      return;
    }
    setIsSaving(true);

    const payload = {
      type: "event",
      name: `Event: ${formik.values.eventTitle}`,
      design: {
        primaryColor: bgColor,
        coverImage, // Base64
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
        setFormError(data.error || "Failed to save event.");
      }
    } catch (e) {
      console.error(e);
      setFormError("An unexpected error occurred while saving.");
    } finally {
      setIsSaving(false);
    }
  };

  const previewData = {
    design: { primaryColor: bgColor, coverImage },
    content: { ...formik.values },
  };

  // Direct QR Value (for builder preview before save)
  // We can use the ticket URL directly if available, or just empty until saved
  const qrValue = generatedLink || formik.values.ticketUrl || "";

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:calendar-star-bold" className="text-primary" />
        Event QR Builder
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <EventForm
          formik={formik}
          bgColor={bgColor}
          setBgColor={setBgColor}
          coverImage={coverImage}
          handleImageUpload={handleImageUpload}
          removeCover={removeCover}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
          formError={formError}
          setFormError={setFormError}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <EventPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
