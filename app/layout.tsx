import type { Metadata } from "next";
import '@/public/globals.css';
import { MainProvider } from "@/provider/main-context";

export const metadata: Metadata = {
  title: "Monpay",
  description: "Monpay payment widget",
  icons: {
    icon: "/monpay-logo.svg",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        <MainProvider>
          {children}
        </MainProvider>
      </body>
    </html>
  );
}
