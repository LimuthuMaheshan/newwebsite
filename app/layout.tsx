import { Geist, Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import Navbar from "@/lib/Navbar";


const inter = Inter({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})



export const metadata:Metadata = {
 
  title: "Pro Websites LK | Helping You Close the Best Deals Online",
  description:
    "Pro Websites LK creates professional, high-converting websites to help you secure the best deals. Boost your online presence with designs that drive results.",
  keywords: [
    "website design",
    "web development",
    "online deals",
    "business website",
    "Pro Websites LK",
    "high-converting websites",
  ],
  openGraph: {
    title: "Pro Websites LK | Helping You Close the Best Deals Online",
    description:
      "Pro Websites LK creates professional, high-converting websites to help you secure the best deals. Boost your online presence with designs that drive results.",
    url: "https://www.prowebsites.lk/",
    siteName: "Pro Websites LK",
    images: [
      {
        url: "https://www.prowebsites.lk/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pro Websites LK - Helping You Close the Best Deals",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pro Websites LK | Helping You Close the Best Deals Online",
    description:
      "Pro Websites LK creates professional, high-converting websites to help you secure the best deals. Boost your online presence with designs that drive results.",
    images: ["https://www.prowebsites.lk/assets/og-image.jpg"],
  },


}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", inter.variable)}
    >

     
      <body>
        <Navbar></Navbar>
     
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
