"use client";

import React, { useState, useRef } from "react";
import Button from "./ui/Button";
import toast from "react-hot-toast";

const QRCodeMerge = () => {
  const [qrImage, setQrImage] = useState(null);
  const [styleImage, setStyleImage] = useState(null);
  const [mergedImageUrl, setMergedImageUrl] = useState(null);
  const [blendMode, setBlendMode] = useState("multiply");
  const [enhanceContrast, setEnhanceContrast] = useState(false);
  const qrFileInputRef = useRef(null);
  const styleFileInputRef = useRef(null);
  const canvasRef = useRef(null);

  const handleImageUpload = (file, setImage) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          setImage(img);
          setMergedImageUrl(null);
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const blendImages = () => {
    if (!qrImage || !styleImage) {
      toast.error("Please upload both a Pattern QR Code and a Style Image.");
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const size = Math.min(
      qrImage.width,
      qrImage.height,
      styleImage.width,
      styleImage.height,
      1024,
    );
    canvas.width = size;
    canvas.height = size;

    // Draw style image first
    ctx.drawImage(styleImage, 0, 0, size, size);

    // Apply selected blend mode
    ctx.globalCompositeOperation = blendMode;

    // Draw QR code pattern image on top
    ctx.drawImage(qrImage, 0, 0, size, size);

    // Reset composite operation
    ctx.globalCompositeOperation = "source-over";

    // Enhance contrast if selected (simple threshold binarization for scannability)
    if (enhanceContrast) {
      const imageData = ctx.getImageData(0, 0, size, size);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const luminance =
          data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
        const color = luminance < 128 ? 0 : 255;
        data[i] = data[i + 1] = data[i + 2] = color;
      }
      ctx.putImageData(imageData, 0, 0);
    }

    const url = canvas.toDataURL("image/png");
    setMergedImageUrl(url);
  };

  const handleDownload = () => {
    if (!mergedImageUrl) return;
    const a = document.createElement("a");
    a.href = mergedImageUrl;
    a.download = "styled-qr-code.png";
    a.click();
  };

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-300/70">
            <span className="h-px w-6 bg-slate-500/60" />
            QR Styling Tool
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold text-white leading-tight">
            Style a QR Code with
            <span className="block bg-cyan-400 bg-clip-text text-transparent">
              Another Image
            </span>
          </h1>
          <p className="mt-3 text-sm text-slate-300/80 max-w-2xl">
            Upload a QR code for the pattern and another image for the style.
            The two will be blended together to create an artistic QR code. The
            final image will still be scannable if the contrast is high enough.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left side: Inputs */}
          <div className="space-y-6">
            <div className="bg-surface/50 backdrop-blur-xl rounded-2xl border border-border-strong shadow-2xl p-6 space-y-6">
              {/* Pattern QR Code Upload */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-text-muted">
                  Upload Pattern QR Code
                </label>
                <input
                  type="file"
                  accept="image/*"
                  ref={qrFileInputRef}
                  onChange={(e) =>
                    handleImageUpload(e.target.files[0], setQrImage)
                  }
                  className="block w-full text-xs text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-sky-600 file:px-4 file:py-2.5 file:text-xs file:font-semibold file:text-white hover:file:bg-sky-700 cursor-pointer"
                />
                {qrImage && (
                  <div className="mt-4 rounded-xl bg-white p-4 shadow-lg flex justify-center">
                    <img
                      src={qrImage.src}
                      alt="Pattern QR Code Preview"
                      className="max-w-[200px] max-h-[200px] w-auto h-auto rounded-lg object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Style Image Upload */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-text-muted">
                  Upload Style Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  ref={styleFileInputRef}
                  onChange={(e) =>
                    handleImageUpload(e.target.files[0], setStyleImage)
                  }
                  className="block w-full text-xs text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-violet-600 file:px-4 file:py-2.5 file:text-xs file:font-semibold file:text-white hover:file:bg-violet-700 cursor-pointer"
                />
                {styleImage && (
                  <div className="mt-4 rounded-xl bg-white p-4 shadow-lg flex justify-center">
                    <img
                      src={styleImage.src}
                      alt="Style Image Preview"
                      className="max-w-[200px] max-h-[200px] w-auto h-auto rounded-lg object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Blend Mode and Contrast Options */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-text-muted">
                  Blend Mode
                </label>
                <select
                  value={blendMode}
                  onChange={(e) => setBlendMode(e.target.value)}
                  className="w-full rounded-lg border border-border-strong bg-muted/50 px-4 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="multiply">Multiply</option>
                  <option value="overlay">Overlay</option>
                  <option value="screen">Screen</option>
                </select>
                <label className="flex items-center gap-2 text-sm text-text-muted">
                  <input
                    type="checkbox"
                    checked={enhanceContrast}
                    onChange={(e) => setEnhanceContrast(e.target.checked)}
                    className="rounded"
                  />
                  Enhance Contrast (for better scannability)
                </label>
              </div>

              {/* Merge Button */}
              <Button
                variant="primary"
                onClick={blendImages}
                disabled={!qrImage || !styleImage}
                fullWidth
              >
                Generate Styled QR Code
              </Button>
            </div>
          </div>

          {/* Right side: Result */}
          <div className="space-y-6">
            <div className="bg-surface/50 backdrop-blur-xl rounded-2xl border border-border-strong shadow-2xl p-6">
              <h2 className="text-lg font-semibold text-text-muted mb-4">
                Styled Result
              </h2>
              <div className="rounded-xl bg-white p-4 shadow-lg shadow-muted/40 mb-4">
                {mergedImageUrl ? (
                  <img
                    src={mergedImageUrl}
                    alt="Styled QR Code"
                    className="max-w-full h-auto rounded-lg"
                  />
                ) : (
                  <div className="flex h-64 items-center justify-center bg-slate-100 text-sm text-slate-400 rounded-lg">
                    Styled result will appear here
                  </div>
                )}
              </div>
              <Button
                variant="primary"
                onClick={handleDownload}
                disabled={!mergedImageUrl}
                fullWidth
              >
                📥 Download Styled Image
              </Button>
              <p className="mt-4 text-xs text-slate-400 text-center">
                PNG export with high quality.
              </p>
            </div>
          </div>
        </div>

        {/* Hidden canvas for merging */}
        <canvas ref={canvasRef} style={{ display: "none" }} />
      </div>
    </main>
  );
};

export default QRCodeMerge;
