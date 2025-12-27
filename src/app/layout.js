import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import { ThemeProvider } from "@/components/theme-provider"; // এটা ইমপোর্ট করো
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/Navbar"; // আমরা একটু পরেই এটা বানাবো

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Care.xyz",
  description: "Baby sitting and elderly care platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Navbar /> {/* ন্যাপবার এখানে বসালাম */}
            <main className="min-h-screen">
              {children}
            </main>
            <Toaster />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}