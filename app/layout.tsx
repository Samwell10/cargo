import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/local/theme-provider";
import ReduxProvider from "@/lib/ReduxProvider";
import { Toaster } from "sonner";
import TokenRefresh from "@/lib/TokenRefresh";
import Header from "@/components/local/Header";

export const metadata: Metadata = {
  title: "Cargopaid Escrow App",
  description: "Cargopaid Escrow App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`antialiased`}>
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <ReduxProvider>
            <TokenRefresh />

              {children}
          </ReduxProvider>{" "}
          <Toaster richColors closeButton />{" "}
        </ThemeProvider>{" "}
      </body>
    </html>
  );
}
