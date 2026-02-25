"use client";

import React, { useState, useMemo } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Icon } from "@iconify/react";
import VCardPreview from "./previews/VCardPreview";
import VCardForm from "./qr-forms/VCardForm";
import toast from "react-hot-toast";

// Helper: escape vCard values
const esc = (s = "") =>
  String(s)
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;")
    .replace(/\r/g, "");

export default function VCardQR() {
  // --- DESIGN STATE ---
  const [primaryColor, setPrimaryColor] = useState("#527ac9");
  const [secondaryColor, setSecondaryColor] = useState("#7ec09f");

  // --- ASSETS STATE ---
  const [profileImage, setProfileImage] = useState(null); // Preview URL
  const [profileImageBase64, setProfileImageBase64] = useState(null); // Save data

  // --- API STATE ---
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  // --- FORMIK ---
  const formik = useFormik({
    initialValues: {
      givenName: "",
      familyName: "",
      company: "",
      jobTitle: "",
      summary: "",

      addressMode: "search",
      addressSearch: "",
      addressManual: {
        street: "",
        city: "",
        region: "",
        postalCode: "",
        country: "",
      },

      addContactTop: true,
      contacts: [{ type: "Phone", label: "Phone", value: "" }],
    },
    validationSchema: Yup.object({
      givenName: Yup.string().required("Given name is required"),
    }),
    onSubmit: () => {},
  });

  // --- HANDLERS ---
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
      const reader = new FileReader();
      reader.onloadend = () => setProfileImageBase64(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const addContact = () => {
    const newContacts = [
      ...formik.values.contacts,
      { type: "Phone", label: "Phone", value: "" },
    ];
    formik.setFieldValue("contacts", newContacts);
  };

  const removeContact = (index) => {
    const newContacts = formik.values.contacts.filter((_, i) => i !== index);
    formik.setFieldValue("contacts", newContacts);
  };

  const updateContact = (index, field, value) => {
    const newContacts = [...formik.values.contacts];
    newContacts[index][field] = value;
    formik.setFieldValue("contacts", newContacts);
  };

  // --- VCARD GENERATION ---
  const vcardText = useMemo(() => {
    const {
      givenName,
      familyName,
      company,
      jobTitle,
      summary,
      addressMode,
      addressSearch,
      addressManual,
      contacts,
    } = formik.values;

    const lines = [];
    lines.push("BEGIN:VCARD");
    lines.push("VERSION:3.0");
    lines.push(`N:${esc(familyName)};${esc(givenName)};;;`);
    lines.push(`FN:${esc(`${givenName} ${familyName}`.trim())}`);
    if (company) lines.push(`ORG:${esc(company)}`);
    if (jobTitle) lines.push(`TITLE:${esc(jobTitle)}`);
    if (summary) lines.push(`NOTE:${esc(summary)}`);

    // Address
    if (addressMode === "manual") {
      const { street, city, region, postalCode, country } = addressManual;
      if (street || city || region || postalCode || country) {
        const adr = `;;${esc(street)};${esc(city)};${esc(region)};${esc(
          postalCode,
        )};${esc(country)}`;
        lines.push(`ADR;TYPE=HOME:${adr}`);
      }
    } else if (addressMode === "search" && addressSearch.trim()) {
      lines.push(`ADR;TYPE=HOME:;;${esc(addressSearch)};;;;`);
    }

    // Contacts
    contacts.forEach((c) => {
      const t = (c.type || "Other").toLowerCase();
      const val = (c.value || "").trim();
      if (!val) return;

      if (t.includes("phone") || t.includes("mobile"))
        lines.push(`TEL;TYPE=${c.type.toUpperCase()}:${esc(val)}`);
      else if (t.includes("email"))
        lines.push(`EMAIL;TYPE=INTERNET:${esc(val)}`);
      else if (t.includes("website")) lines.push(`URL:${esc(val)}`);
      else {
        if (val.startsWith("http")) lines.push(`URL:${esc(val)}`);
        else lines.push(`X-${c.type.toUpperCase()}:${esc(val)}`);
      }
    });

    lines.push("END:VCARD");
    return lines.join("\n");
  }, [formik.values]);

  // --- SAVE HANDLER ---
  const handleSaveAndGenerate = async () => {
    if (!formik.isValid || !formik.values.givenName) {
      toast.error("Please fill in the required name fields.");
      return;
    }
    setIsSaving(true);

    const payload = {
      type: "vcard",
      name: `vCard: ${formik.values.givenName} ${formik.values.familyName}`,
      design: {
        primaryColor,
        secondaryColor,
        profileImage: profileImageBase64 || profileImage, // Use base64 for save
      },
      content: {
        ...formik.values,
        vcardText, // Store generated string for easy retrieval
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

  // --- PREVIEW DATA ---
  const previewData = {
    design: { primaryColor, secondaryColor, profileImage },
    content: {
      ...formik.values,
      vcardText,
    },
  };

  const qrValue = generatedLink || vcardText; // Use link if generated, else vcard raw text for instant preview

  return (
    <div className="min-h-screen p-8 ">
      <h1 className="text-4xl font-extrabold mb-8 text-center flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:user-circle-gear-bold" className="text-primary" />
        vCard QR Builder
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* LEFT FORM */}
        <VCardForm
          formik={formik}
          primaryColor={primaryColor}
          setPrimaryColor={setPrimaryColor}
          secondaryColor={secondaryColor}
          setSecondaryColor={setSecondaryColor}
          handleImageUpload={handleImageUpload}
          addContact={addContact}
          removeContact={removeContact}
          updateContact={updateContact}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center sticky top-10 h-fit">
          <VCardPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
