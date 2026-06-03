import { Inter, Poppins } from "next/font/google";

import "./globals.css";
import Navigation from "@/components/Navigation/Navigation";
import Footer from "@/components/Footer/Footer";
import {NextIntlClientProvider} from 'next-intl';
import { getMessages, getTranslations } from "next-intl/server";
import { Providers } from "@/providers/Providers";

// Configurer Inter pour le texte courant
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Configurer Poppins pour les titres
const poppins = Poppins({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
});

export async function generateMetadata() {

  const t = await getTranslations("HomePage.metadata");

  return {
    title: t("title"),
    description: t("description"),
  };
}


export default async function RootLayout({ children, params }) {
    const messages = await getMessages();
    const {locale} = await params;

  return (
    <html lang={locale} suppressHydrationWarning
    className={`${inter.variable} ${poppins.variable}`}>
      <body className={`${inter.variable}`}>
        <Providers>
          <NextIntlClientProvider messages={messages}>
              <Navigation />
                <main>{children}</main>
              <Footer />
            </NextIntlClientProvider>
        </Providers>
      </body>
    </html>
  );
}
