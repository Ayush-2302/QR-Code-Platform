"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import LocationPreview from "./previews/LocationPreview";
import LocationForm from "./qr-forms/LocationForm";
import { Icon } from "@iconify/react";

export default function LocationQR() {
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [formError, setFormError] = useState(null);

  const formik = useFormik({
    initialValues: {
      address: "",
      locationName: "",
      latitude: "",
      longitude: "",
    },
    validationSchema: Yup.object({
      // Either address OR lat/long is required.
    }),
    onSubmit: () => {},
  });

  const handleSaveAndGenerate = async () => {
    setFormError(null);
    const hasAddress = !!formik.values.address;
    const hasCoords = !!formik.values.latitude && !!formik.values.longitude;

    if (!hasAddress && !hasCoords) {
      setFormError("Please enter an Address OR Coordinates.");
      return;
    }
    setIsSaving(true);

    const payload = {
      type: "location",
      name: `Location: ${
        formik.values.locationName || formik.values.address || "Coords"
      }`,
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
        setFormError(data.error || "Failed to save Location QR.");
      }
    } catch (e) {
      console.error(e);
      setFormError("Error saving.");
    } finally {
      setIsSaving(false);
    }
  };

  const previewData = {
    content: {
      ...formik.values,
    },
  };

  const qrValue = generatedLink || "";

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:map-trifold-duotone" className="text-primary" />
        Location QR Builder
      </h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <LocationForm
          formik={formik}
          formError={formError}
          setFormError={setFormError}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <LocationPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
