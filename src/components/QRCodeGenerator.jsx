"use client";

import React, { useState, useRef, useEffect } from "react";
import QRCode from "qrcode";
import { SketchPicker } from "react-color";
import { Icon } from "@iconify/react";
import Button from "./ui/Button";

const QRCodeGenerator = () => {
  const [inputText, setInputText] = useState("");
  const [mode, setMode] = useState("simple");
  const [logoFile, setLogoFile] = useState(null);
  const [fullImageFile, setFullImageFile] = useState(null);
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const qrCanvasRef = useRef(null);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [showColorPickers, setShowColorPickers] = useState(false);

  useEffect(() => {
    if (!inputText) return;

    const options = {
      errorCorrectionLevel: "H",
      margin: 1,
      width: 400,
      color: {
        dark: fgColor,
        light: bgColor,
      },
    };

    if (mode === "simple") {
      QRCode.toDataURL(inputText, options)
        .then((url) => {
          setQrDataUrl(url);
          setDownloadUrl(url);
        })
        .catch(console.error);
    } else if (mode === "logo") {
      generateLogoQR();
    } else if (mode === "full") {
      generateFullQR();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputText, mode, logoFile, fullImageFile, fgColor, bgColor]);

  const generateLogoQR = async () => {
    if (!inputText || !logoFile) return;
    try {
      const canvas = qrCanvasRef.current;
      const options = {
        errorCorrectionLevel: "H",
        margin: 1,
        width: 400,
        color: {
          dark: fgColor,
          light: bgColor,
        },
      };
      await QRCode.toCanvas(canvas, inputText, options);

      const ctx = canvas.getContext("2d");
      const size = canvas.width;

      const logoImg = new Image();
      logoImg.onload = () => {
        const logoSize = size * 0.22;
        const dx = (size - logoSize) / 2;
        const dy = (size - logoSize) / 2;

        ctx.clearRect(dx, dy, logoSize, logoSize);
        ctx.drawImage(logoImg, dx, dy, logoSize, logoSize);

        const url = canvas.toDataURL();
        setQrDataUrl(url);
        setDownloadUrl(url);
      };

      logoImg.src = URL.createObjectURL(logoFile);
    } catch (error) {
      console.error(error);
    }
  };

  const generateFullQR = () => {
    if (!inputText || !fullImageFile) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = async () => {
        try {
          const canvas = document.createElement("canvas");
          const size = 400;
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");

          // Draw background image (cover)
          const scale = Math.max(size / img.width, size / img.height);
          const x = (size - img.width * scale) / 2;
          const y = (size - img.height * scale) / 2;
          ctx.drawImage(img, x, y, img.width * scale, img.height * scale);

          // Generate QR with transparent background
          const qrCanvas = document.createElement("canvas");
          await QRCode.toCanvas(qrCanvas, inputText, {
            errorCorrectionLevel: "H",
            margin: 1,
            width: size,
            color: {
              dark: fgColor,
              light: "#00000000",
            },
          });

          ctx.drawImage(qrCanvas, 0, 0);

          const url = canvas.toDataURL("image/png");
          setQrDataUrl(url);
          setDownloadUrl(url);
        } catch (error) {
          console.error("QR Generation Error:", error);
        }
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(fullImageFile);
  };

  const handleDownload = () => {
    if (!downloadUrl) return;
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = "qr-code.png";
    a.click();
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="max-w-5xl w-full flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">
        {/* Left side: heading + form */}
        <section className="flex-1 min-w-0">
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-text-muted">
            <span className="h-px w-6 bg-border-strong" />
            QR Studio
          </p>
          <h1 className="mt-4 text-3xl sm:text-4xl font-semibold text-text leading-tight">
            Create beautiful, branded
            <span className="block bg-cyan-400 bg-clip-text text-transparent underline underline-offset-4 decoration-primary/30">
              QR codes in seconds
            </span>
          </h1>
          <p className="mt-4 mb-8 text-sm text-text-muted leading-relaxed max-w-md">
            Enter your URL or text, choose a style, optionally add your logo,
            and download a high-quality
            <span className="block bg-cyan-400 bg-clip-text text-transparent underline decoration-primary/30">
              QR code ready to use.
            </span>
          </p>
          <div className="backdrop-blur-xl rounded-2xl border border-muted shadow-xl p-6 sm:p-7 space-y-6">
            {/* Text Input */}
            <div className="space-y-2 flex flex-col">
              <label className="text-sm font-medium text-text-muted">
                Content to encode
              </label>
              <input
                type="text"
                placeholder="https://your-landing-page.com or any text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full rounded-xl border border-border-strong bg-muted/50 px-4 py-3 text-sm text-text placeholder:text-text-subtle focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
              />
              <p className="text-xs text-slate-400">
                Tip: Use UTM parameters to track scans in your analytics.
              </p>
            </div>

            {/* Mode Selection */}
            <div className="space-y-3 flex flex-col">
              <p className="text-sm font-medium text-text-muted">
                QR code style
              </p>
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                <Button
                  variant="ghost"
                  onClick={() => setMode("simple")}
                  className={
                    "flex flex-col items-start rounded-xl border px-3.5 py-3 text-left text-xs " +
                    (mode === "simple"
                      ? "border-primary bg-primary/10 shadow-[0_0_0_1px_rgba(47,134,235,0.5)]"
                      : "border-border-strong hover:border-border-line bg-muted/40")
                  }
                >
                  <span className="font-semibold text-slate-100">Simple</span>
                  <span className="mt-1 text-[11px] text-text-muted whitespace-normal wrap-break-word">
                    Clean QR with high error correction.
                  </span>
                </Button>

                <Button
                  variant="ghost"
                  onClick={() => setMode("logo")}
                  className={
                    "flex flex-col items-start rounded-xl border px-3.5 py-3 text-left text-xs " +
                    (mode === "logo"
                      ? "border-secondary bg-secondary/10 shadow-[0_0_0_1px_rgba(16,185,129,0.5)]"
                      : "border-border-strong hover:border-border-line bg-muted/40")
                  }
                >
                  <span className="font-semibold text-slate-100">Logo QR</span>
                  <span className="mt-1 text-[11px] text-text-muted whitespace-normal wrap-break-word">
                    Place your logo in the center.
                  </span>
                </Button>

                <Button
                  variant="ghost"
                  onClick={() => setMode("full")}
                  className={
                    "flex flex-col items-start rounded-xl border px-3.5 py-3 text-left text-xs " +
                    (mode === "full"
                      ? "border-violet-500 bg-violet-500/10 shadow-[0_0_0_1px_rgba(139,92,246,0.5)]"
                      : "border-border-strong hover:border-border-line bg-muted/40")
                  }
                >
                  <span className="font-semibold text-text">Full image</span>
                  <span className="mt-1 text-[11px] text-text-muted whitespace-normal wrap-break-word">
                    Blend QR with a background image.
                  </span>
                </Button>
              </div>
            </div>

            {/* Color Customization */}
            <div className="space-y-3">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-text-muted">
                  Customization
                </label>
                <span className="text-[10px] text-text-subtle uppercase tracking-widest font-bold bg-muted px-1.5 py-0.5 rounded">
                  internal
                </span>
              </div>
              <Button
                variant="secondary"
                onClick={() => setShowColorPickers(!showColorPickers)}
                className="w-full"
              >
                {showColorPickers ? "Hide" : "Customize QR"} Colors
              </Button>
              {showColorPickers && (
                <div className="flex gap-4">
                  <div>
                    <label className="text-sm font-medium text-text-muted block mb-2">
                      Foreground Color
                    </label>
                    <SketchPicker
                      color={fgColor}
                      onChange={(color) => setFgColor(color.hex)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-muted block mb-2">
                      Background Color
                    </label>
                    <SketchPicker
                      color={bgColor}
                      onChange={(color) => setBgColor(color.hex)}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Logo Upload */}
            {mode === "logo" && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted">
                  Upload logo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setLogoFile(e.target.files ? e.target.files[0] : null)
                  }
                  className="block w-full text-xs text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-sky-600 file:px-4 file:py-2.5 file:text-xs file:font-semibold file:text-white hover:file:bg-sky-700 cursor-pointer"
                />
                {logoFile && (
                  <p className="text-xs text-text-subtle mt-1">
                    ✓ {logoFile.name}
                  </p>
                )}
              </div>
            )}

            {/* Full Image Upload */}
            {mode === "full" && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted">
                  Upload background image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setFullImageFile(e.target.files ? e.target.files[0] : null)
                  }
                  className="block w-full text-xs text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-violet-600 file:px-4 file:py-2.5 file:text-xs file:font-semibold file:text-white hover:file:bg-violet-700 cursor-pointer"
                />
                {fullImageFile && (
                  <p className="text-xs text-emerald-400 mt-1">
                    ✓ {fullImageFile.name}
                  </p>
                )}
              </div>
            )}

            {!qrDataUrl && inputText && (
              <p className="pt-1 text-xs text-slate-400">
                Select a style and upload required files to generate your QR.
              </p>
            )}
          </div>
        </section>

        {/* Right side: preview card */}
        <section className="w-full lg:w-[380px] shrink-0">
          {" "}
          <div className="relative h-full">
            <div className="absolute inset-0 -z-10 blur-3xl bg-primary/20 opacity-70" />
            <div className="relative rounded-2xl border border-muted backdrop-blur-xl shadow-xl px-6 py-7 flex flex-col items-center focus:outline-none">
              <h2 className="text-sm font-semibold tracking-wide text-text-muted mb-1">
                Live preview
              </h2>
              <p className="text-[11px] text-slate-400 mb-5">
                Scan on your phone to test before downloading.
              </p>

              <div className="rounded-xl bg-white p-4 shadow-lg shadow-muted/40 mb-5">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt="Generated QR"
                    className="h-56 w-56 object-contain"
                  />
                ) : (
                  <div className="flex h-56 w-56 items-center justify-center bg-slate-100 text-xs text-slate-400">
                    QR preview will appear here
                  </div>
                )}
              </div>

              <Button
                variant="primary"
                onClick={handleDownload}
                disabled={!downloadUrl}
                icon={
                  <Icon icon="ph:download-simple-bold" className="text-lg" />
                }
              >
                Download PNG
              </Button>

              <p className="mt-4 text-[11px] text-slate-400 text-center whitespace-normal leading-relaxed">
                Transparent PNG export for websites, print, and social media.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Hidden canvas */}
      <canvas
        ref={qrCanvasRef}
        style={{ display: "none" }}
        width={400}
        height={400}
      />
    </main>
  );
};

export default QRCodeGenerator;
