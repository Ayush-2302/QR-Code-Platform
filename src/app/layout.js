import { Inter } from "next/font/google";
import "./globals.css";
import Tabs from "../components/Tabs";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "QR Code Platform",
  description: "Create, customize, and manage QR codes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true} data-lt-installed={true}>
      <body
        className={`${inter.className} bg-page min-h-screen whitespace-nowrap overflow-x-hidden`}
      >
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1e1e2e",
              color: "#e2e8f0",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: "600",
            },
            success: {
              iconTheme: { primary: "#7ec09f", secondary: "#1e1e2e" },
            },
            error: {
              iconTheme: { primary: "#f87171", secondary: "#1e1e2e" },
            },
          }}
        />
        <Tabs />
        <main>{children}</main>
      </body>
    </html>
  );
}
