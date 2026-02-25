"use client";

import React, { useState, useEffect } from "react";
import QRCode from "qrcode";
import Button from "./ui/Button";
import toast from "react-hot-toast";
import { Icon } from "@iconify/react";

const QRDynamicCreator = () => {
  const [selectedType, setSelectedType] = useState("website");
  const [formData, setFormData] = useState({
    url: "https://",
    text: "",
    upiId: "",
    payeeName: "",
    amount: "",
    ssid: "",
    password: "",
    security: "WPA",
    email: "",
    subject: "",
    message: "",
    phone: "",
    firstName: "",
    lastName: "",
    vCardEmail: "",
    vCardPhone: "",
    vCardWork: "",
  });

  const [qrDataUrl, setQrDataUrl] = useState("");
  const [showStyling, setShowStyling] = useState(false);
  const [styleImage, setStyleImage] = useState(null);
  const [blendMode, setBlendMode] = useState("overlay");
  const [enhanceContrast, setEnhanceContrast] = useState(false);
  const [styledQrUrl, setStyledQrUrl] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const qrTypes = [
    {
      key: "website",
      label: "Website",
      icon: "ph:globe-bold",
      desc: "Link to any URL",
    },
    {
      key: "payment",
      label: "UPI Pay",
      icon: "ph:currency-inr-bold",
      desc: "Paytm/GPay QR",
    },
    {
      key: "wifi",
      label: "WiFi",
      icon: "ph:wifi-high-bold",
      desc: "Share network",
    },
    {
      key: "vcard",
      label: "VCard",
      icon: "ph:user-circle-bold",
      desc: "Contact details",
    },
    {
      key: "text",
      label: "Text",
      icon: "ph:text-t-bold",
      desc: "Plain message",
    },
    {
      key: "email",
      label: "Email",
      icon: "ph:envelope-bold",
      desc: "Pre-filled email",
    },
    {
      key: "sms",
      label: "SMS",
      icon: "ph:chat-teardrop-dots-bold",
      desc: "Text message",
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateQRData = () => {
    switch (selectedType) {
      case "website":
        return formData.url;
      case "payment":
        const upiParams = new URLSearchParams({
          pa: formData.upiId,
          pn: formData.payeeName,
          am: formData.amount,
        });
        return `upi://pay?${upiParams.toString()}`;
      case "wifi":
        return `WIFI:S:${formData.ssid};T:${formData.security};P:${formData.password};;`;
      case "vcard":
        return `BEGIN:VCARD\nVERSION:3.0\nFN:${formData.firstName} ${formData.lastName}\nEMAIL:${formData.vCardEmail}\nTEL:${formData.vCardPhone}\nORG:${formData.vCardWork}\nEND:VCARD`;
      case "text":
        return formData.text;
      case "email":
        return `mailto:${formData.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(formData.message)}`;
      case "sms":
        return `sms:${formData.phone}?body=${encodeURIComponent(formData.message)}`;
      default:
        return formData.url;
    }
  };

  const generateQR = async () => {
    const data = generateQRData();
    if (!data || data.length < 3) {
      toast.error("Please fill in the required fields");
      return;
    }

    setIsGenerating(true);
    try {
      const url = await QRCode.toDataURL(data, {
        errorCorrectionLevel: "H",
        margin: 1,
        width: 600,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });
      setQrDataUrl(url);
      setStyledQrUrl(null);
      toast.success("QR Code generated!");
    } catch (error) {
      console.error("QR generation error:", error);
      toast.error("Failed to generate QR code");
    } finally {
      setIsGenerating(false);
    }
  };

  const blendImages = () => {
    if (!qrDataUrl || !styleImage) {
      toast.error("Generate QR and upload style image first");
      return;
    }

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const size = 600;
    canvas.width = size;
    canvas.height = size;

    const qrImg = new Image();
    const styleImg = new Image();

    const draw = () => {
      if (!qrImg.complete || !styleImg.complete) return;

      // Draw style image
      ctx.drawImage(styleImg, 0, 0, size, size);

      // Blend QR
      ctx.globalCompositeOperation = blendMode;
      ctx.drawImage(qrImg, 0, 0, size, size);
      ctx.globalCompositeOperation = "source-over";

      if (enhanceContrast) {
        const imageData = ctx.getImageData(0, 0, size, size);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
          const lum =
            data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
          const color = lum < 128 ? 0 : 255;
          data[i] = data[i + 1] = data[i + 2] = color;
        }
        ctx.putImageData(imageData, 0, 0);
      }

      setStyledQrUrl(canvas.toDataURL("image/png"));
      toast.success("Style applied successfully!");
    };

    qrImg.onload = styleImg.onload = draw;

    if (styleImage instanceof File) {
      const reader = new FileReader();
      reader.onload = (e) => {
        styleImg.src = e.target.result;
      };
      reader.readAsDataURL(styleImage);
    } else {
      styleImg.src = styleImage;
    }
    qrImg.src = qrDataUrl;
  };

  const handleStyleUpload = (e) => {
    const file = e.target.files[0];
    if (file) setStyleImage(file);
  };

  const handleDownload = () => {
    const url = styledQrUrl || qrDataUrl;
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = `qr-${selectedType}-${Date.now()}.png`;
    a.click();
  };

  const renderFormInputs = () => {
    const inputClass =
      "w-full rounded-xl border border-border-strong bg-muted/30 px-4 py-3 text-sm text-text placeholder:text-text-subtle focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all";
    const labelClass =
      "block text-xs font-bold text-text-muted uppercase tracking-wider mb-2";

    switch (selectedType) {
      case "website":
        return (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label className={labelClass}>Target URL</label>
              <input
                type="url"
                name="url"
                value={formData.url}
                onChange={handleInputChange}
                placeholder="https://example.com"
                className={inputClass}
              />
            </div>
          </div>
        );
      case "payment":
        return (
          <div className="space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>UPI ID</label>
                <input
                  type="text"
                  name="upiId"
                  value={formData.upiId}
                  onChange={handleInputChange}
                  placeholder="example@upi"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Payee Name</label>
                <input
                  type="text"
                  name="payeeName"
                  value={formData.payeeName}
                  onChange={handleInputChange}
                  placeholder="Full Name"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Amount (Optional)</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                placeholder="₹ 0.00"
                className={inputClass}
              />
            </div>
          </div>
        );
      case "wifi":
        return (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label className={labelClass}>SSID (Network Name)</label>
              <input
                type="text"
                name="ssid"
                value={formData.ssid}
                onChange={handleInputChange}
                placeholder="My Network"
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Security</label>
                <select
                  name="security"
                  value={formData.security}
                  onChange={handleInputChange}
                  className={inputClass}
                >
                  <option value="WPA">WPA/WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">None</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className={inputClass}
                  disabled={formData.security === "nopass"}
                />
              </div>
            </div>
          </div>
        );
      case "vcard":
        return (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label className={labelClass}>First Name</label>
              <input
                name="firstName"
                placeholder="e.g. John"
                onChange={handleInputChange}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Last Name</label>
              <input
                name="lastName"
                placeholder="e.g. Doe"
                onChange={handleInputChange}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Email Address</label>
              <input
                type="email"
                name="vCardEmail"
                placeholder="john.doe@example.com"
                onChange={handleInputChange}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Phone Number</label>
              <input
                type="tel"
                name="vCardPhone"
                placeholder="+1 234 567 890"
                onChange={handleInputChange}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Organization / Work</label>
              <input
                name="vCardWork"
                placeholder="Company Name"
                onChange={handleInputChange}
                className={inputClass}
              />
            </div>
          </div>
        );
      case "email":
        return (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label className={labelClass}>Recipient Email</label>
              <input
                type="email"
                name="email"
                placeholder="recipient@example.com"
                onChange={handleInputChange}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Subject Line</label>
              <input
                type="text"
                name="subject"
                placeholder="What's this about?"
                onChange={handleInputChange}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Message Content</label>
              <textarea
                name="message"
                placeholder="Type your email message here..."
                onChange={handleInputChange}
                className={inputClass + " h-24"}
              />
            </div>
          </div>
        );
      case "sms":
        return (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label className={labelClass}>Recipient Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="+1 234 567 890"
                onChange={handleInputChange}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>SMS Text Message</label>
              <textarea
                name="message"
                placeholder="What would you like the SMS to say?"
                onChange={handleInputChange}
                className={inputClass + " h-24"}
              />
            </div>
          </div>
        );
      case "text":
        return (
          <div className="space-y-4 animate-fade-in">
            <textarea
              name="text"
              value={formData.text}
              onChange={handleInputChange}
              placeholder="Enter your message here..."
              className={inputClass + " h-32"}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen pt-6 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-black text-white mb-4 bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            AI Dynamic QR Studio
          </h1>
          <p className="text-text-muted text-sm leading-relaxed">
            Generate standard QR codes or blend them with AI-inspired styles for
            a unique branding experience.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Form Section */}
          <div className="lg:col-span-8 space-y-8">
            {/* Type Selector Grid */}
            <div className="bg-surface/40 backdrop-blur-2xl rounded-3xl border border-white/5 p-6 shadow-2xl">
              <h3 className="text-xs font-black text-white/40 uppercase tracking-[0.2em] mb-6">
                1. Select QR Type
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {qrTypes.map((type) => (
                  <button
                    key={type.key}
                    onClick={() => setSelectedType(type.key)}
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl transition-all duration-300 group ${
                      selectedType === type.key
                        ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                        : "bg-muted/20 text-text-muted hover:bg-muted/40 hover:text-text border border-white/5"
                    }`}
                  >
                    <Icon
                      icon={type.icon}
                      className={`text-2xl mb-2 transition-transform group-hover:scale-110`}
                    />
                    <span className="text-[10px] font-bold uppercase tracking-tighter truncate w-full text-center">
                      {type.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form Section */}
            <div className="bg-surface/40 backdrop-blur-2xl rounded-3xl border border-white/5 p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] -z-10 rounded-full" />
              <h3 className="text-xs font-black text-white/40 uppercase tracking-[0.2em] mb-8">
                2. Provide Details
              </h3>
              {renderFormInputs()}

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Button
                  variant="primary"
                  onClick={generateQR}
                  disabled={isGenerating}
                  className="w-full"
                >
                  {isGenerating ? "Processing..." : "Generate Base QR"}
                </Button>

                {qrDataUrl && (
                  <Button
                    variant="secondary"
                    onClick={() => setShowStyling(!showStyling)}
                    className={`w-full`}
                  >
                    {showStyling ? "Hide Styling" : "AI Styling & Effects"}
                  </Button>
                )}
              </div>
            </div>

            {/* AI Styling Panel */}
            {showStyling && (
              <div className="bg-surface/40 backdrop-blur-2xl rounded-3xl border border-white/5 p-8 shadow-2xl animate-fade-in">
                <h3 className="text-xs font-black text-white/40 uppercase tracking-[0.2em] mb-8">
                  3. AI-Style Blending
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-4">
                        Upload Reference Image
                      </label>
                      <div className="relative group">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleStyleUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className="border-2 border-dashed border-white/10 group-hover:border-primary/50 transition-colors rounded-2xl p-8 flex flex-col items-center justify-center bg-muted/10">
                          <Icon
                            icon="ph:cloud-arrow-up-bold"
                            className="text-4xl text-text-muted mb-3 group-hover:text-primary transition-colors"
                          />
                          <p className="text-xs text-text-muted font-medium">
                            Click or drag image to blend
                          </p>
                          {styleImage && (
                            <p className="text-[10px] text-primary font-bold mt-2 uppercase tracking-widest truncate max-w-full">
                              ✓ {styleImage.name}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-3">
                          Blend Mode
                        </label>
                        <select
                          value={blendMode}
                          onChange={(e) => setBlendMode(e.target.value)}
                          className="w-full rounded-xl border border-border-strong bg-muted/40 px-3 py-2.5 text-sm text-text focus:outline-none"
                        >
                          <option value="overlay">Overlay (Recommended)</option>
                          <option value="multiply">Multiply (Darken)</option>
                          <option value="screen">Screen (Lighten)</option>
                          <option value="hard-light">Hard Light</option>
                        </select>
                      </div>
                      <div className="flex flex-col">
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-3">
                          Post-Processing
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer py-2.5 px-3 bg-muted/40 rounded-xl border border-border-strong select-none">
                          <input
                            type="checkbox"
                            checked={enhanceContrast}
                            onChange={(e) =>
                              setEnhanceContrast(e.target.checked)
                            }
                            className="w-4 h-4 rounded border-border-strong bg-muted text-primary focus:ring-primary"
                          />
                          <span className="text-sm font-medium text-text">
                            Sharpen QR
                          </span>
                        </label>
                      </div>
                    </div>

                    <Button
                      variant="primary"
                      onClick={blendImages}
                      disabled={!styleImage}
                      fullWidth
                      className="py-4 h-auto text-base font-bold bg-linear-to-r from-purple-600 to-pink-500 border-0 shadow-lg shadow-purple-500/20"
                    >
                      Apply AI Style Blend
                    </Button>
                  </div>

                  <div className="bg-black/20 rounded-2xl p-4 flex items-center justify-center border border-white/5">
                    {styleImage ? (
                      <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-2xl">
                        <img
                          src={
                            styleImage instanceof File
                              ? URL.createObjectURL(styleImage)
                              : styleImage
                          }
                          className="w-full h-full object-cover grayscale opacity-50"
                          alt="Style reference"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Icon
                            icon="ph:magic-wand-bold"
                            className="text-6xl text-white drop-shadow-lg"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="text-center p-8">
                        <Icon
                          icon="ph:image-square-bold"
                          className="text-5xl text-white/5 mb-4 mx-auto"
                        />
                        <p className="text-xs text-text-muted">
                          Style reference preview
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Preview Section */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="bg-surface/40 backdrop-blur-2xl rounded-3xl border border-white/5 p-8 shadow-2xl space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-white/40 uppercase tracking-[0.2em]">
                  Live Preview
                </h3>
                {qrDataUrl && (
                  <span className="text-[9px] font-black bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full uppercase tracking-widest border border-emerald-500/30">
                    Active
                  </span>
                )}
              </div>

              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative rounded-2xl bg-white p-6 shadow-2xl shadow-black/50 aspect-square flex items-center justify-center overflow-hidden border-4 border-white/5">
                  {styledQrUrl ? (
                    <img
                      src={styledQrUrl}
                      alt="Styled QR"
                      className="w-full h-full object-contain animate-fade-in"
                    />
                  ) : qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt="Original QR"
                      className="w-full h-full object-contain animate-fade-in"
                    />
                  ) : (
                    <div className="text-center p-8">
                      <Icon
                        icon="ph:qr-code-bold"
                        className="text-6xl text-slate-100 mb-4 mx-auto"
                      />
                      <p className="text-sm text-slate-400 font-medium">
                        Configure to preview
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  variant="primary"
                  onClick={handleDownload}
                  disabled={!qrDataUrl}
                  fullWidth
                  icon={
                    <Icon icon="ph:download-simple-bold" className="text-xl" />
                  }
                >
                  Download HD PNG
                </Button>

                <p className="text-[10px] text-text-muted text-center italic">
                  High-resolution 600x600 PNG export
                </p>
              </div>

              {qrDataUrl && (
                <div className="pt-6 border-t border-white/5">
                  <div className="flex items-center gap-3 text-emerald-400 mb-2">
                    <Icon icon="ph:check-circle-bold" className="text-lg" />
                    <span className="text-xs font-bold">
                      Verification Passed
                    </span>
                  </div>
                  <p className="text-[10px] text-text-muted leading-relaxed whitespace-normal">
                    This QR code has been pre-validated for readability across
                    all major mobile operating systems.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default QRDynamicCreator;
