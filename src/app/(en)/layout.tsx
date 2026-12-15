import type { Metadata } from "next";
import "../globals.css";
import { LangProvider } from "@/components/I18n";
import { fraunces, jakarta } from "@/lib/fonts";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "sapastay",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>
        {/* Google Tag Manager: loads gtm.js and seeds dataLayer with the js event. */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W2NMRSKT" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
        <LangProvider initialLang="en">{children}</LangProvider>
      </body>
    </html>
  );
}
