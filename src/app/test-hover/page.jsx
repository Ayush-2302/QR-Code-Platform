"use client";
import React from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";

const qrType = {
  title: "Test",
  icon: "ic:round-bug-report",
  link: "#",
  description: "This is a test for the hover effect.",
};

export default function TestHoverPage() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">
          Test Hover Effect
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <Link href={qrType.link} key={qrType.title}>
            <div className="bg-bg-page rounded-lg p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-white hover:shadow-2xl group">
              <Icon
                icon={qrType.icon}
                className="text-5xl mb-4 text-white group-hover:text-muted"
              />
              <h3 className="text-xl font-bold text-white group-hover:text-muted">
                {qrType.title}
              </h3>
              <p className="text-muted group-hover:text-muted mt-2">
                {qrType.description}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
