"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";

const tabs = [
  { to: "/", name: "QR Hub", id: "qr-hub" },
  { to: "/generator", name: "QR Code", id: "qr-code" },
  { to: "/merge", name: "QR Merge", id: "qr-merge" },
  { to: "/dynamic", name: "Dynamic QR", id: "dynamic-qr" },
];

export default function Tabs() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md border-b border-border-strong shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="shrink-0 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white shadow-lg">
              <Icon icon="ph:qr-code-bold" className="text-xl" />
            </div>
            <span className="text-lg font-bold bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
              QR Platform
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {tabs.map((tab) => (
              <Link
                key={tab.id}
                href={tab.to}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  pathname === tab.to
                    ? "bg-primary text-white shadow-md scale-105"
                    : "text-text-muted hover:text-text hover:bg-muted/50"
                }`}
              >
                {tab.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              <Icon
                icon={isOpen ? "ph:x-bold" : "ph:list-bold"}
                className="text-2xl"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <div
        className={`lg:hidden absolute top-16 left-0 w-full bg-gray-950 backdrop-blur-lg border-b border-border-strong shadow-xl transition-all duration-300 ease-in-out origin-top ${
          isOpen
            ? "scale-y-100 opacity-100 visible"
            : "scale-y-0 opacity-0 invisible"
        }`}
      >
        <div className="px-4 pt-2 pb-6  space-y-1">
          {tabs.map((tab) => (
            <Link
              key={tab.id}
              href={tab.to}
              className={`flex items-center px-4 py-3 rounded-xl text-base font-bold transition-all ${
                pathname === tab.to
                  ? "bg-primary/10 text-primary border-l-4 border-primary"
                  : "text-text-muted hover:bg-muted"
              }`}
            >
              {tab.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
