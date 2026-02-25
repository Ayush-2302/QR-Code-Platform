"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import QRPDFPreview from "../../../components/qr-hub/previews/QRPDFPreview";

export default function QRPDFPage() {
  const [content, setContent] = useState({
    title: "",
    description: "",
    company: "",
    website: "",
    pdfBase64: "",
  });

  const [design, setDesign] = useState({
    primaryColor: "#3b82f6",
    secondaryColor: "#1e40af",
    logo: "",
  });

  const handleContentChange = (e) => {
    const { name, value } = e.target;
    setContent((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setContent((prev) => ({ ...prev, pdfBase64: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setDesign((prev) => ({ ...prev, logo: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="max-w-5xl w-full flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">
        {/* Left Column: Form */}
        <section className="flex-1 min-w-0">
          <div className="mb-8">
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-text-muted">
              <span className="h-px w-6 bg-border-strong" />
              PDF QR Code
            </p>
            <h1 className="mt-4 text-3xl sm:text-4xl font-semibold text-text leading-tight">
              Share documents with a
              <span className="block bg-cyan-400 bg-clip-text text-transparent underline underline-offset-4 decoration-primary/30">
                scannable PDF link
              </span>
            </h1>
            <p className="mt-4 text-sm text-text-muted leading-relaxed max-w-md">
              Upload your PDF, customize the landing page, and generate a QR
              code that users can scan to view or download the document.
            </p>
          </div>

          <div className="backdrop-blur-xl rounded-2xl border border-muted shadow-xl p-6 sm:p-7 space-y-6">
            {/* PDF Upload */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-muted">
                Upload PDF Document
              </label>
              <div className="relative group">
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="block w-full text-xs text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-primary/10 file:text-primary file:px-4 file:py-2.5 file:text-xs file:font-bold hover:file:bg-primary/20 cursor-pointer border border-border-strong rounded-xl p-1"
                />
              </div>
              {content.pdfBase64 && (
                <p className="text-xs text-emerald-400 flex items-center gap-1">
                  <Icon icon="ph:check-circle-fill" /> PDF uploaded successfully
                </p>
              )}
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted">
                  Document Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={content.title}
                  onChange={handleContentChange}
                  placeholder="e.g. Annual Report 2026"
                  className="w-full rounded-xl border border-border-strong bg-muted/50 px-4 py-3 text-sm text-text placeholder:text-text-subtle focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted">
                  Company Name
                </label>
                <input
                  type="text"
                  name="company"
                  value={content.company}
                  onChange={handleContentChange}
                  placeholder="e.g. Acme Corp"
                  className="w-full rounded-xl border border-border-strong bg-muted/50 px-4 py-3 text-sm text-text placeholder:text-text-subtle focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-muted">
                Description
              </label>
              <textarea
                name="description"
                value={content.description}
                onChange={handleContentChange}
                placeholder="Brief description of the document..."
                rows={3}
                className="w-full rounded-xl border border-border-strong bg-muted/50 px-4 py-3 text-sm text-text placeholder:text-text-subtle focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-muted">
                Website URL (Optional)
              </label>
              <input
                type="url"
                name="website"
                value={content.website}
                onChange={handleContentChange}
                placeholder="https://your-website.com"
                className="w-full rounded-xl border border-border-strong bg-muted/50 px-4 py-3 text-sm text-text placeholder:text-text-subtle focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
              />
            </div>

            {/* Branding */}
            <div className="pt-4 border-t border-border-line space-y-4">
              <h3 className="text-sm font-bold text-text">Branding & Design</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted">
                    Primary Color
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={design.primaryColor}
                      onChange={(e) =>
                        setDesign({ ...design, primaryColor: e.target.value })
                      }
                      className="h-10 w-14 rounded cursor-pointer bg-transparent border-0 p-0"
                    />
                    <span className="text-xs font-mono text-text-muted">
                      {design.primaryColor}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted">
                    Upload Logo
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    className="block w-full text-xs text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-muted file:text-text-muted file:px-4 file:py-2 file:text-xs file:font-bold hover:file:bg-muted/80 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Preview */}
        <section className="w-full lg:w-[400px] shrink-0">
          <div className="sticky top-8">
            <div className="relative rounded-3xl border border-muted backdrop-blur-xl shadow-2xl overflow-hidden bg-page">
              <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:20px_20px]" />
              <div className="relative p-6">
                <QRPDFPreview
                  data={{ content, design }}
                  qrValue="https://example.com/demo-pdf-link"
                />
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs text-text-muted">
                Preview mode. The QR code will point to your uploaded PDF once
                generated.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
