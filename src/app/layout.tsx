import type { Metadata } from "next";
import "./globals.css";
import ReduxProvider from "@/providers/ReduxProvider";
import ThemeProvider from "@/providers/ThemeProvider";
import StorefrontLayout from "@/components/layout/StorefrontLayout";

export const metadata: Metadata = {
  title: "Bud & Things | Made with thought. Given with feeling.",
  description: "Thoughtfully handcrafted candles, home decor and meaningful gifts from Bud & Things.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" data-skin="silk">
            <body suppressHydrationWarning>
                <ReduxProvider>
                    <ThemeProvider>
                        <StorefrontLayout>{children}</StorefrontLayout>
                    </ThemeProvider>
                </ReduxProvider>
            </body>
        </html>
    );
}