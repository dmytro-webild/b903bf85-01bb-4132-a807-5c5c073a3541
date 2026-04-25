import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Raleway } from "next/font/google";



export const metadata: Metadata = {
  title: 'Al Kabir Tour and Travels | Premium Hajj & Umrah Services',
  description: 'Professional Hajj and Umrah service provider. We ensure a peaceful, comfortable, and well-managed spiritual journey.',
  openGraph: {
    "title": "Al Kabir Tour and Travels",
    "description": "Trusted agency for your Hajj and Umrah pilgrimage.",
    "type": "website",
    "siteName": "Al Kabir Tour and Travels"
  },
  twitter: {
    "card": "summary_large_image"
  },
};

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${raleway.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
