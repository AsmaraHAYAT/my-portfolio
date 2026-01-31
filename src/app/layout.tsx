import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaTiktok, FaLinkedin } from "react-icons/fa";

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
          
          {/* Left side - Image & Name */}
          <div className="flex items-center space-x-3">
            <Image
              src="/img.jpg"
              alt="Asmara Profile"
              width={45}
              height={45}
              className="rounded-full border"
            />
            <span className="font-semibold text-gray-800 text-lg">
              Asmara
            </span>
          </div>

          {/* Right side - Links */}
          <nav className="flex space-x-6 text-lg font-medium">
            <Link href="/" className="font-bold px-3 py-2 rounded-md hover:bg-blue-100 hover:text-blue-600">
              Home
            </Link>
            <Link href="/about" className="font-bold px-3 py-2 rounded-md hover:bg-blue-100 hover:text-blue-600">
              About
              
            </Link>
            <Link href="/projects" className="font-bold px-3 py-2 rounded-md hover:bg-blue-100 hover:text-blue-600">
              Projects
            </Link>
            <Link href="/contact" className="font-bold px-3 py-2 rounded-md hover:bg-blue-100 hover:text-blue-600">
              Contact
            </Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-grow flex flex-col items-center justify-center text-center py-10">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 py-6 text-center text-white">
          
          {/* Social Icons */}
          <div className="flex justify-center space-x-6 mb-3 text-2xl">
            
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition"
            >
              <FaFacebook size={36} />
            </a>

            <a
              href="https://www.instagram.com/asmara.lali?igsh=dDZtZXU0aTllcXNh"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500 transition"
            >
              <FaInstagram size={36} />
            </a>

            <a
              href="https://www.tiktok.com/@asmara.lali?_r=1&_t=ZS-93VSoloCrn3"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300 transition"
            >
              <FaTiktok size={36} />
            </a>

            <a
              href="https://www.linkedin.com/in/asmara-hayat-asmara-516087389"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaLinkedin size={36}/>
            </a>

          </div>

          <p className="text-sm text-gray-400">
            © 2025 Asmara | All Rights Reserved.
          </p>
        </footer>

      </body>
    </html>
  );
}
