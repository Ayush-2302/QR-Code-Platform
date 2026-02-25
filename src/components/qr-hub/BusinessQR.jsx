"use client";

import React, { useState, useMemo } from "react";
import { SketchPicker } from "react-color";
import { useFormik } from "formik";
import * as Yup from "yup";
import BusinessPreview from "./previews/BusinessPreview";
import BusinessForm from "./qr-forms/BusinessForm";
import { Icon } from "@iconify/react";
import Button from "../ui/Button";
import toast from "react-hot-toast";

// Escape helper for vCard
const esc = (s = "") =>
  String(s)
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;")
    .replace(/\r/g, "");

export default function BusinessQR() {
  // --- DESIGN STATE ---
  const [primaryColor, setPrimaryColor] = useState("#527ac9");
  const [secondaryColor, setSecondaryColor] = useState("#7ec09f");

  // --- ASSETS STATE (Base64 for saving, URL for preview) ---
  const [logo, setLogo] = useState(null);
  const [logoBase64, setLogoBase64] = useState(null);
  const [cover, setCover] = useState(null);
  const [coverBase64, setCoverBase64] = useState(null);

  const handleFileUpload = (e, setPreview, setBase64) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      const reader = new FileReader();
      reader.onloadend = () => setBase64(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // --- API STATE ---
  const [isSaving, setIsSaving] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  // --- FORMIK ---
  const formik = useFormik({
    initialValues: {
      businessName: "",
      tagline: "",
      industry: "",
      description: "",
      // Address
      addressMode: "search",
      addressSearch: "",
      street: "",
      city: "",
      region: "",
      postalCode: "",
      country: "",
      // Links
      links: [{ type: "Phone", label: "Phone", value: "" }],
    },
    validationSchema: Yup.object({
      businessName: Yup.string().required("Business Name is required"),
    }),
    onSubmit: () => {},
  });

  // --- HELPERS ---
  const addLink = () => {
    const newLinks = [
      ...formik.values.links,
      { type: "Phone", label: "Phone", value: "" },
    ];
    formik.setFieldValue("links", newLinks);
  };

  const removeLink = (index) => {
    const newLinks = formik.values.links.filter((_, i) => i !== index);
    formik.setFieldValue("links", newLinks);
  };

  const updateLink = (index, field, value) => {
    const newLinks = [...formik.values.links];
    const prevType = newLinks[index]?.type;
    const prevLabel = newLinks[index]?.label;
    newLinks[index][field] = value;

    // Auto-populate label when the type changes, unless user provided a custom label
    if (field === "type") {
      const DEFAULT_LABELS = {
        Phone: "Call",
        WhatsApp: "WhatsApp",
        Email: "Email",
        Website: "Visit Website",
        "Google Maps": "View Map",
        "Google Review": "Leave Review",
        Instagram: "Instagram",
        Facebook: "Facebook",
        LinkedIn: "LinkedIn",
        TikTok: "TikTok",
        YouTube: "YouTube",
        Twitter: "Twitter",
        GitHub: "GitHub",
        Pinterest: "Pinterest",
        Yelp: "Yelp",
        Trustpilot: "Trustpilot",
        OpenTable: "OpenTable",
        "Uber Eats": "Uber Eats",
        DoorDash: "DoorDash",
        Other: "",
      };

      const newType = value;
      const defaultForNew = DEFAULT_LABELS[newType] ?? newType;
      const defaultForPrev = DEFAULT_LABELS[prevType] ?? prevType;

      // If label is empty or still the previous default, override it with the new default
      if (!prevLabel || prevLabel === defaultForPrev || prevLabel === prevType) {
        newLinks[index].label = defaultForNew;
      }
    }

    formik.setFieldValue("links", newLinks);
  };

  // --- VCARD GENERATION (Local Logic) ---
  const vcardText = useMemo(() => {
    const {
      businessName,
      industry,
      tagline,
      description,
      addressMode,
      addressSearch,
      street,
      city,
      region,
      postalCode,
      country,
      links,
    } = formik.values;

    const v = [];
    v.push("BEGIN:VCARD");
    v.push("VERSION:3.0");
    v.push(`FN:${esc(businessName)}`);
    v.push(`ORG:${esc(businessName)}`);
    if (industry) v.push(`ROLE:${esc(industry)}`);
    if (tagline) v.push(`TITLE:${esc(tagline)}`);
    if (description) v.push(`NOTE:${esc(description)}`);

    if (addressMode === "manual") {
      const adr = `;;${esc(street)};${esc(city)};${esc(region)};${esc(
        postalCode,
      )};${esc(country)}`;
      v.push(`ADR;TYPE=WORK:${adr}`);
    } else if (addressSearch.trim()) {
      v.push(`ADR;TYPE=WORK:;;${esc(addressSearch)};;;;`);
    }

    links.forEach((c) => {
      if (!c.value.trim()) return;
      const type = c.type.toLowerCase();
      if (type.includes("phone")) v.push(`TEL;TYPE=WORK:${esc(c.value)}`);
      else if (type.includes("email"))
        v.push(`EMAIL;TYPE=WORK:${esc(c.value)}`);
      else if (type.includes("website") || c.value.startsWith("http"))
        v.push(`URL:${esc(c.value)}`);
      else v.push(`X-${c.type.toUpperCase()}:${esc(c.value)}`);
    });

    v.push("END:VCARD");
    return v.join("\n");
  }, [formik.values]);

  const downloadVCF = () => {
    const blob = new Blob([vcardText], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${formik.values.businessName || "business"}.vcf`.replace(
      /\s+/g,
      "_",
    );
    a.click();
    URL.revokeObjectURL(url);
  };

  // --- SAVE HANDLER ---
  const handleSaveAndGenerate = async () => {
    if (!formik.isValid || !formik.values.businessName) {
      toast.error("Please fill in the required fields (Business Name).");
      return;
    }
    setIsSaving(true);

    // Address String for Preview
    let displayAddress = "";
    if (formik.values.addressMode === "manual") {
      displayAddress = [
        formik.values.street,
        formik.values.city,
        formik.values.region,
        formik.values.country,
      ]
        .filter(Boolean)
        .join(", ");
    } else {
      displayAddress = formik.values.addressSearch;
    }

    const payload = {
      type: "business",
      name: formik.values.businessName,
      design: {
        primaryColor,
        secondaryColor,
        logo: logoBase64 || logo, // Best effort (base64 preferred)
        cover: coverBase64 || cover,
      },
      content: {
        ...formik.values,
        address: displayAddress,
        vcardText, // Store generated vCard too if we want to restore it later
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

  // --- PREVIEW DATA CONSTRUCTION ---
  const previewData = {
    design: { primaryColor, secondaryColor, logo, cover },
    content: {
      ...formik.values,
      address:
        formik.values.addressMode === "manual"
          ? [formik.values.street, formik.values.city, formik.values.region]
              .filter(Boolean)
              .join(", ")
          : formik.values.addressSearch,
    },
  };

  // QR Value logic: If link generated, use that. Else use vCard text (instant).
  const qrValue = generatedLink || vcardText;

  return (
    <div className="p-10 min-h-screen ">
      <h1 className="text-4xl font-extrabold text-center mb-10 flex items-center justify-center gap-3 text-text">
        <Icon icon="ph:storefront-bold" className="text-primary" />
        Business QR Builder
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT FORM */}
        <BusinessForm
          formik={formik}
          primaryColor={primaryColor}
          setPrimaryColor={setPrimaryColor}
          secondaryColor={secondaryColor}
          setSecondaryColor={setSecondaryColor}
          handleFileUpload={handleFileUpload}
          logo={logo}
          setLogo={setLogo}
          setLogoBase64={setLogoBase64}
          cover={cover}
          setCover={setCover}
          setCoverBase64={setCoverBase64}
          isSaving={isSaving}
          generatedLink={generatedLink}
          handleSaveAndGenerate={handleSaveAndGenerate}
          addLink={addLink}
          removeLink={removeLink}
          updateLink={updateLink}
        />

        {/* RIGHT PREVIEW */}
        <div className="flex flex-col items-center sticky top-10 h-fit">
          <Button
            variant="secondary"
            size="md"
            onClick={downloadVCF}
            className="mb-4"
          >
            Download vCard (.vcf)
          </Button>
          <BusinessPreview data={previewData} qrValue={qrValue} />
        </div>
      </div>
    </div>
  );
}
