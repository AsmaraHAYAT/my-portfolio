import "./globals.css";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Asmara Portfolio",
  description: "Personal portfolio website built with Next.js 15 and TailwindCSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
          {/* Left side - Image and Name */}
          <div className="flex items-center space-x-3">
            <Image
              src="/profile.jpg"
              alt="Asmara Profile"
              width={45}
              height={45}
              className="rounded-full border"
            />
            <span className="font-semibold text-gray-800 text-lg">Asmara</span>
          </div>

          {/* Right side - Navigation Links */}
          <nav className="flex space-x-6 text-lg font-medium">
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <Link href="/about" className="hover:text-blue-600">
              About
            </Link>
            <Link href="/projects" className="hover:text-blue-600">
              Projects
            </Link>
            <Link href="/contact" className="hover:text-blue-600">
              Contact
            </Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-grow flex flex-col items-center justify-center text-center py-10">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white py-6 text-center border-t text-gray-600">
          <div className="flex justify-center space-x-6 mb-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700"
            >
              Facebook
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-600"
            >
              Instagram
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black"
            >
              TikTok
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600"
            >
              LinkedIn
            </a>
          </div>
          <p>© 2025 Asmara | All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}
