import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/shared/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EatRight AI — India's Smartest Food Intelligence",
  description:
    "Transform your kitchen, restaurant choices, and diet habits with AI-powered food intelligence. Fridge-to-Meal recipes, Smart Order Guide, and Diet Streak tracking.",
  keywords: ["food AI", "healthy eating", "Indian recipes", "diet tracker", "meal planner"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-body antialiased`}>
        <ThemeProvider>
          <div className="gradient-mesh" />
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Toaster
            position="bottom-right"
            toastOptions={{
              className: "toast-custom",
              duration: 4000,
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
