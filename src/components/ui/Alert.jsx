"use client";

import React from "react";
import { Icon } from "@iconify/react";
import Button from "./Button";

const variants = {
  success: {
    bg: "bg-green-50",
    border: "border-green-200",
    text: "text-green-800",
    icon: "ph:check-circle-bold",
    iconColor: "text-green-500",
  },
  error: {
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-800",
    icon: "ph:x-circle-bold",
    iconColor: "text-red-500",
  },
  warning: {
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    text: "text-yellow-800",
    icon: "ph:warning-circle-bold",
    iconColor: "text-yellow-500",
  },
  info: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-800",
    icon: "ph:info-bold",
    iconColor: "text-blue-500",
  },
};

export default function Alert({
  type = "info",
  title,
  message,
  onClose,
  className = "",
}) {
  const variant = variants[type] || variants.info;

  return (
    <div
      className={`flex items-start p-4 rounded-lg border ${variant.bg} ${variant.border} ${className}`}
    >
      <Icon
        icon={variant.icon}
        className={`w-6 h-6 mr-3 ${variant.iconColor} flex-shrink-0 mt-0.5`}
      />
      <div className="flex-1">
        {title && (
          <h3 className={`font-semibold text-sm ${variant.text} mb-1`}>
            {title}
          </h3>
        )}
        <div className={`text-sm ${variant.text} opacity-90`}>{message}</div>
      </div>
      {onClose && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className={`ml-3 ${variant.text} hover:opacity-70 transition-opacity p-0 min-w-0 bg-transparent hover:bg-transparent shadow-none`}
        >
          <Icon icon="ph:x-bold" className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
}
