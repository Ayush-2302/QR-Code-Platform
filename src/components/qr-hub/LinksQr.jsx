"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { SketchPicker } from "react-color";
import LinksPreview from "./previews/LinksPreview";
import LinksForm from "./qr-forms/LinksForm";
import { Icon } from "@iconify/react";

export default function LinksQr() {
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [formError, setFormError] = useState(null);

  const formik = useFormik({
    initialValues: {
      primaryColor: "#527ac9", // Background
      secondaryColor: "#FFFFFF", // Card BG
      accentColor: "#7ec09f", // Link Text
      title: "",
      description: "",
      image: "",
      links: [], // Array of { text, url, image }
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Page title is required"),
    }),
    onSubmit: () => {},
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        formik.setFieldValue("image", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Link Management
  const addLink = () => {
    const newLinks = [...formik.values.links, { text: "", url: "", image: "" }];
    formik.setFieldValue("links", newLinks);
  };

  const removeLink = (index) => {
    const newLinks = formik.values.links.filter((_, i) => i !== index);
    formik.setFieldValue("links", newLinks);
  };

  const updateLink = (index, field, value) => {
    const newLinks = [...formik.values.links];
    newLinks[index][field] = value;
    formik.setFieldValue("links", newLinks);
  };

  const handleLinkImageUpload = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateLink(index, "image", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveAndGenerate = async () => {
    setFormError(null);
    if (!formik.isValid || !formik.dirty) {
      // Force validate
      const errors = await formik.validateForm();
      if (Object.keys(errors).length > 0) {
        setFormError("Please fill in all required fields.");
        return;
      }
    }

    setIsSaving(true);
    const payload = {
      type: "links", // New type
      name: `Links: ${formik.values.title}`,
      design: {
        primaryColor: formik.values.primaryColor,
        secondaryColor: formik.values.secondaryColor,
        accentColor: formik.values.accentColor,
      },
      content: {
        title: formik.values.title,
        description: formik.values.description,
        logo: formik.values.image,
        links: formik.values.links.map((l) => ({
          label: l.text,
          url: l.url,
          image: l.image,
        })),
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
        setFormError(data.error || "Failed to save Links QR.");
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
      primaryColor: formik.values.primaryColor, // Link button bg in preview logic
    },
    content: {
      title: formik.values.title,
      description: formik.values.description,
      logo: formik.values.image,
      links: formik.values.links.map((l) => ({
        label: l.text,
        url: l.url,
      })),
    },
  };

  return (
    <div className="min-h-screen p-10 ">
      <h1 className="text-4xl font-extrabold mb-10 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:link-simple-horizontal-bold" className="text-primary" />
        Links Page Builder
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <LinksForm
          formik={formik}
          formError={formError}
          setFormError={setFormError}
          handleImageUpload={handleImageUpload}
          addLink={addLink}
          removeLink={removeLink}
          updateLink={updateLink}
          handleLinkImageUpload={handleLinkImageUpload}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <LinksPreview data={previewData} qrValue={generatedLink} />
        </div>
      </div>
    </div>
  );
}
