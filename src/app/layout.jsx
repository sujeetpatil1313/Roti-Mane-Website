import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import App from "@/components/app";

// Initialize fonts
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Roti Mane - Authentic Taste, Traditional Heart",
  description: "Experience the finest traditional rotis and more at Roti Mane.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="antialiased selection:bg-orange-100 selection:text-orange-900">
        <App>{children}</App>
      </body>
    </html>
  );
}
