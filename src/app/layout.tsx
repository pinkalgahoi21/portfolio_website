import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { portfolio as p, siteUrl, basePath } from "../data/portfolio";
import "./globals.css";
const title = p.name + " | Backend, Distributed Systems & AI Developer";
const image = siteUrl + "/social.png";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: p.summary,
  alternates: { canonical: siteUrl + "/" },
  openGraph: {
    type: "website",
    title,
    description: p.value,
    url: siteUrl,
    images: [{ url: image, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: p.value,
    images: [image],
  },
  icons: { icon: basePath + "/icon.svg" },
};
const themeScript = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'})()`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={GeistSans.className}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
