import { Outfit } from "next/font/google";
import { AuthProvider } from "../context/AuthContext";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: "Campus Maintenance System",
  description: "Report, track, and resolve campus maintenance issues seamlessly.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable}`}>
      <body>
        <AuthProvider>
          <div className="bg-blob bg-blob-1"></div>
          <div className="bg-blob bg-blob-2"></div>
          <div className="layout-container">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
