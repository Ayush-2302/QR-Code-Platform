"use client";
import React, { useState, useEffect, useRef } from "react";
import QRTypeSelector from "./QRTypeSelector";
import QRCode from "react-qr-code";
import { SketchPicker } from "react-color";
import { generateQR, encodeQRData } from "../utils/qrUtils";
import ErrorBoundary from "./ErrorBoundary";
import Button from "./ui/Button";

const QRGenerator = () => {
  const [selectedType, setSelectedType] = useState("url");
  const [inputData, setInputData] = useState({ url: "" });
  const [qrDataURL, setQrDataURL] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [customOptions, setCustomOptions] = useState({
    colors: { foreground: "#000000", background: "#FFFFFF" },
  });
  const [showColorPickers, setShowColorPickers] = useState(false);
  const qrCodeRef = useRef(null);

  useEffect(() => {
    const generate = async () => {
      if (!inputData[Object.keys(inputData)[0]]) {
        setQrDataURL(null);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const encodedData = encodeQRData(selectedType, inputData);
        setQrDataURL(encodedData);
      } catch (err) {
        console.error("Generation failed:", err);
        setError("Failed to generate QR code. Data may be too long.");
        setQrDataURL(null);
      }
      setLoading(false);
    };
    generate();
  }, [inputData, selectedType, customOptions]);

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setInputData({});
    setQrDataURL(null);
    setError(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDownload = () => {
    if (qrCodeRef.current) {
      const svg = qrCodeRef.current.querySelector("svg");
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        const pngFile = canvas.toDataURL("image/png");
        const downloadLink = document.createElement("a");
        downloadLink.download = "qrcode.png";
        downloadLink.href = pngFile;
        downloadLink.click();
      };
      img.src = `data:image/svg+xml;base64,${btoa(svgData)}`;
    }
  };

  const getInputFields = () => {
    switch (selectedType) {
      case "url":
      case "pdf":
      case "image":
      case "video":
      case "menu":
      case "mp3":
      case "social":
        return (
          <input
            type="url"
            name="url"
            placeholder={`Enter ${selectedType} URL`}
            value={inputData.url || ""}
            onChange={handleInputChange}
            className="w-full p-2 border border-border bg-surface text-text rounded mb-4"
            required
          />
        );
      case "wifi":
        return (
          <>
            <input
              type="text"
              name="ssid"
              placeholder="Network Name (SSID)"
              value={inputData.ssid || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-border bg-surface text-text rounded mb-2"
            />
            <select
              name="security"
              value={inputData.security || "WPA"}
              onChange={handleInputChange}
              className="w-full p-2 border border-border bg-surface text-text rounded mb-2"
            >
              <option value="WPA">WPA/WPA2</option>
              <option value="WEP">WEP</option>
              <option value="nopass">No Password</option>
            </select>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={inputData.password || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-border bg-surface text-text rounded mb-4"
            />
          </>
        );
      case "vcard":
        return (
          <>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={inputData.name || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-border bg-surface text-text rounded mb-2"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={inputData.phone || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-border bg-surface text-text rounded mb-2"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={inputData.email || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-border bg-surface text-text rounded mb-2"
            />
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={inputData.address || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-border bg-surface text-text rounded mb-4"
            />
          </>
        );
      case "text":
        return (
          <textarea
            name="text"
            placeholder="Enter text"
            value={inputData.text || ""}
            onChange={handleInputChange}
            className="w-full p-2 border border-border bg-surface text-text rounded mb-4"
            rows={3}
          />
        );
      case "email":
        return (
          <>
            <input
              type="email"
              name="email"
              placeholder="Recipient Email"
              value={inputData.email || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-border bg-surface text-text rounded mb-2"
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={inputData.subject || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-border bg-surface text-text rounded mb-2"
            />
            <textarea
              name="body"
              placeholder="Body"
              value={inputData.body || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-border bg-surface text-text rounded mb-4"
              rows={3}
            />
          </>
        );
      case "sms":
        return (
          <>
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={inputData.phone || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-border bg-surface text-text rounded mb-2"
            />
            <textarea
              name="message"
              placeholder="Message"
              value={inputData.message || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-border bg-surface text-text rounded mb-4"
              rows={3}
            />
          </>
        );
      case "payment":
        return (
          <input
            type="text"
            name="address"
            placeholder="Payment Address (e.g., Bitcoin)"
            value={inputData.address || ""}
            onChange={handleInputChange}
            className="w-full p-2 border border-border bg-surface text-text rounded mb-4"
          />
        );
      default:
        return (
          <input
            type="text"
            name="text"
            placeholder="Enter data"
            value={inputData.text || ""}
            onChange={handleInputChange}
            className="w-full p-2 border border-border bg-surface text-text rounded mb-4"
          />
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <QRTypeSelector
        selectedType={selectedType}
        onTypeSelect={handleTypeSelect}
      />

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-4">Enter Data</h2>
          {getInputFields()}

          <h3 className="text-lg font-semibold mb-3">Customize</h3>
          <div className="space-y-4 mb-6">
            <Button
              variant="secondary"
              onClick={() => setShowColorPickers(!showColorPickers)}
              fullWidth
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
                    color={customOptions.colors.foreground}
                    onChange={(color) =>
                      setCustomOptions({
                        ...customOptions,
                        colors: {
                          ...customOptions.colors,
                          foreground: color.hex,
                        },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-text-muted block mb-2">
                    Background Color
                  </label>
                  <SketchPicker
                    color={customOptions.colors.background}
                    onChange={(color) =>
                      setCustomOptions({
                        ...customOptions,
                        colors: {
                          ...customOptions.colors,
                          background: color.hex,
                        },
                      })
                    }
                  />
                </div>
              </div>
            )}
            {/* TODO: Add logo upload, shapes, error correction */}
          </div>
        </div>

        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-4">Preview</h2>
          {loading && <p>Generating...</p>}
          {error && (
            <div className="text-red-500 bg-red-100 p-3 rounded">{error}</div>
          )}

          <div
            ref={qrCodeRef}
            className="border border-border p-4 rounded bg-white"
          >
            <ErrorBoundary>
              {qrDataURL ? (
                <QRCode
                  value={qrDataURL}
                  size={256}
                  fgColor={customOptions.colors.foreground}
                  bgColor={customOptions.colors.background}
                />
              ) : (
                !loading &&
                !error && (
                  <div className="w-64 h-64 border-2 border-dashed border-border rounded flex items-center justify-center text-text-muted">
                    QR Code will appear here
                  </div>
                )
              )}
            </ErrorBoundary>
          </div>

          {qrDataURL && !error && (
            <Button
              variant="primary"
              onClick={handleDownload}
              className="mt-4 bg-secondary hover:bg-secondary-hover"
            >
              Download PNG
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QRGenerator;
