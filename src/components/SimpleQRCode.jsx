"use client";

import React, { useState, useEffect } from "react";
import QRCode from "qrcode";

const SimpleQRCode = ({ url, fgColor = "#000000", bgColor = "#ffffff" }) => {
  const [qrDataUrl, setQrDataUrl] = useState("");

  useEffect(() => {
    if (!url) {
      setQrDataUrl("");
      return;
    }

    const options = {
      errorCorrectionLevel: "H",
      margin: 2,
      width: 200,
      color: {
        dark: fgColor,
        light: bgColor,
      },
    };

    QRCode.toDataURL(url, options)
      .then((dataUrl) => {
        setQrDataUrl(dataUrl);
      })
      .catch(console.error);
  }, [url, fgColor, bgColor]);

  if (!qrDataUrl) {
    return null;
  }

  return <img src={qrDataUrl} alt="QR Code" className="w-48 h-48 mx-auto" />;
};

export default SimpleQRCode;
