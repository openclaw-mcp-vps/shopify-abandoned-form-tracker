import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormTrace — Track Checkout Abandonment for Shopify",
  description: "Identify exactly where customers abandon your Shopify checkout with field-level analytics and heatmaps. Recover lost revenue starting at $19/mo."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e9b678fb-61e9-410e-9a55-fd8f093abbb7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
