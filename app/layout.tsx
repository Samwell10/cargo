import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/local/theme-provider";
import ReduxProvider from "@/lib/ReduxProvider";
import { Toaster } from "sonner";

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
    <html lang="en">
      <body className={`antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ReduxProvider>{children}</ReduxProvider>{" "}
          <Toaster richColors closeButton />{" "}
        </ThemeProvider>{" "}
      </body>
    </html>
  );
}
