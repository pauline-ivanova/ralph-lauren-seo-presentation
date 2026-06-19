import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ralph Lauren UK SEO Strategy | Proactive Organic Growth",
  description: "Anticipating Demand: A Proactive SEO Strategy for Ralph Lauren. Identifying, Validating, and Commercialising Emerging Fashion Trends.",
  openGraph: {
    title: "Ralph Lauren UK SEO Strategy | Proactive Organic Growth",
    description: "Anticipating Demand: A Proactive SEO Strategy for Ralph Lauren. Identifying, Validating, and Commercialising Emerging Fashion Trends.",
    type: "website",
    locale: "en_GB",
    siteName: "Ralph Lauren UK SEO Strategy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ralph Lauren UK SEO Strategy | Proactive Organic Growth",
    description: "Anticipating Demand: A Proactive SEO Strategy for Ralph Lauren. Identifying, Validating, and Commercialising Emerging Fashion Trends.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#F5F5F0] text-[#041E3A] font-sans" suppressHydrationWarning>
        <div suppressHydrationWarning>
          {children}
        </div>
      </body>
    </html>
  );
}
